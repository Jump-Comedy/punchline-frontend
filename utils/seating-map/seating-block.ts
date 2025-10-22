import { Container, FederatedPointerEvent, Graphics, Point } from "pixi.js";
import { Seat, SeatStatus, SeatType } from "./seat";
import { setDraggable } from "./make-draggable";
import { SeatAllocation, SeatPrice } from "@models/models";
import { SeatNumberGenerator } from "./seat-number-generator";
import { Label } from "./label";
import { v4 as uuidv4 } from "uuid";

export enum ColumnPattern {
  A_Z = "A-Z",
  Z_A = "Z-A",
  A_Z_WITHOUT_I = "A-Z-WITHOUT-I",
  Z_A_WITHOUT_I = "Z-A-WITHOUT-I",
  NUMERIC = "1,2,3",
  NUMERIC_REVERSE = "3,2,1",
  MANUAL = "manual",
}

export enum RowPattern {
  A_Z = "A-Z",
  Z_A = "Z-A",
  A_Z_WITHOUT_I = "A-Z-WITHOUT-I",
  Z_A_WITHOUT_I = "Z-A-WITHOUT-I",
  NUMERIC = "1,2,3",
  NUMERIC_REVERSE = "3,2,1",
  MANUAL = "manual",
}

export enum SectionShape {
  RECTANGLE = "rectangle",
  CIRCLE = "circle",
}

export interface CreateSeatingBlockFromDimensionsInput {
  rows: number;
  columns: number;
  label: string;
  columnPattern: ColumnPattern;
  rowPattern: RowPattern;
  manualRowPattern: string;
  manualColumnPattern: string;
  rowPatternLabelSide: string;
  seatType: SeatType;
  shape: SectionShape;
  totalSeats?: number; // For circle layout
}
export type TwoD = {
  x: number;
  y: number;
};

function addSeatEditOption(s: Seat, parent: any, onSeatEditHandler: any) {
  let pointerDownPoint: Point;
  let pointerUpPoint: Point;
  s.onpointerdown = (e: FederatedPointerEvent) => {
    pointerDownPoint = new Point(e.globalX, e.globalY);
  };
  s.onpointerup = (e: FederatedPointerEvent) => {
    pointerUpPoint = new Point(e.globalX, e.globalY);

    if (
      pointerUpPoint &&
      pointerDownPoint &&
      pointerUpPoint.x === pointerDownPoint.x &&
      pointerUpPoint.y === pointerDownPoint.y
    ) {
      onSeatEditHandler(s, (payload: any) => {
        if (payload.action === "delete") {
          s.visible = false;
        }
        if (payload.action === "save") {
          s.rowLabel = payload.values.rowLabel;
          s.seatLabel = payload.values.seatLabel;
          s.seatNumber = payload.values.seatNumber;
          s.is_accessible_seating = payload.values.is_accessible_seating;
        }
      });
    }
  };
}

function addSeatHoverLabels(s: Seat, parent: any) {
  const rectangleHeight = 20;
  // Check if parent is a circular seating block
  const isCircular = parent instanceof SeatingBlock && parent.shape === SectionShape.CIRCLE;
  let textToShow = isCircular ? `${s.rowLabel}, ${s.seatLabel}` : s.rowLabel + s.seatLabel;
  if (s.price) {
    textToShow += ` (${s.currency_code.toUpperCase()} $${s.price / 100})`;
  }

  s.onpointerover = (e) => {
    if (seatMarker) parent.removeChild(seatMarker);
    seatMarker = new Container();
    const gr = new Graphics();
    gr.beginFill(0x000000);
    gr.drawRect(
      s.x,
      s.y - rectangleHeight * 1.5,
      textToShow.length * 12,
      rectangleHeight,
    );
    gr.endFill();
    const text = new Label(textToShow, {
      fontFamily: "Arial",
      fontSize: 12,
      fill: 0xffffff,
      align: "center",
    });
    text.x = s.x + 5;
    text.y = s.y - rectangleHeight * 1.3;

    gr.addChild(text);
    seatMarker.addChild(gr);
    parent.addChild(seatMarker);
  };
  const out = (e: any) => {
    if (seatMarker) {
      parent.removeChild(seatMarker);
      seatMarker = null;
    }
  };
  s.ontouchmove = out;
  s.onpointerleave = out;
}
function createHeader(label: string, x: number, y: number) {
  const header = new Label(label, {
    fontFamily: "Arial",
    fontSize: 10,
    fill: 0x000000,
    align: "center",
  });
  header.x = x;
  header.y = y;
  return header;
}

function createRowMarker(
  label: string,
  x: number,
  y: number,
  onSeatingBlockEditHandler?: any,
  seatingBlock?: SeatingBlock,
) {
  const rowMarker = new Label(label, {
    fontFamily: "Arial",
    fontSize: 10,
    fill: 0x000000,
    align: "center",
  });
  rowMarker.x = x;
  rowMarker.y = y;
  rowMarker.interactive = true;
  if (onSeatingBlockEditHandler && seatingBlock) {
    rowMarker.onpointerup = (e) => {
      onSeatingBlockEditHandler(seatingBlock, (payload: any) => {
        if (payload.action === "rotate") {
          seatingBlock.angle = payload.values.angle;
        }
        if (payload.action === "delete") {
          seatingBlock.destroy();
        }
        if (payload.action === "setLabelSide") {
          seatingBlock.rowPatternLabelSide = payload.values.labelSide;
        }
        if (payload.action === "setRadius") {
          seatingBlock.circleRadius = payload.values.circleRadius;
          // Need to redraw the circle with new radius
          seatingBlock.removeChildren();
          if (seatingBlock.shape === SectionShape.CIRCLE) {
            // Redraw circle layout with new radius
            seatingBlock.drawCircleLayout(null, onSeatingBlockEditHandler);
          }
        }
        if (payload.action === "setShape") {
          seatingBlock.shape = payload.values.shape;
          // Need to completely redraw the block with new shape
          seatingBlock.removeChildren();
          if (seatingBlock.shape === SectionShape.CIRCLE) {
            // Convert rectangle to circle - use total seats from rows * columns
            if (seatingBlock.totalSeats === 0) {
              seatingBlock.totalSeats = seatingBlock.rows * seatingBlock.columns;
            }
            seatingBlock.drawCircleLayout(null, onSeatingBlockEditHandler);
          } else {
            seatingBlock.drawRectangleLayout(null, onSeatingBlockEditHandler);
          }
        }
      });
    };
  }
  return rowMarker;
}

export type CreateSeatingBlockFromSavedStateInput = TwoD & {
  children: any[];
  type?: string;
  label: string;
  rowPatternLabelSide: string;
  rows: number;
  columns: number;
  angle: number;
  shape?: SectionShape;
  totalSeats?: number;
  circleRadius?: number;
};
let seatMarker: any;
export class SeatingBlock extends Container {
  type: string = "SeatingBlock";
  id: string = "";
  label: string = "";
  rows: number = 0;
  columns: number = 0;
  columnPattern: ColumnPattern = ColumnPattern.NUMERIC;
  rowPattern: RowPattern = RowPattern.A_Z;
  manualRowPattern: string = "";
  manualColumnPattern: string = "";
  rowPatternLabelSide: string = "";
  seatType: SeatType = SeatType.SEAT;
  shape: SectionShape = SectionShape.RECTANGLE;
  totalSeats: number = 0;
  circleRadius: number = 30;
  static createFromDimensions(
    props: CreateSeatingBlockFromDimensionsInput,
    onSeatEditHandler: any,
    onSeatingBlockEditHandler: any,
  ) {
    const sb = new SeatingBlock();
    sb.label = props.label;
    sb.interactive = true;
    sb.rows = props.rows;
    sb.columns = props.columns;
    sb.rowPattern = props.rowPattern;
    sb.columnPattern = props.columnPattern;
    sb.manualRowPattern = props.manualRowPattern;
    sb.manualColumnPattern = props.manualColumnPattern;
    sb.rowPatternLabelSide = props.rowPatternLabelSide;
    sb.seatType = props.seatType;
    sb.shape = props.shape;
    sb.totalSeats = props.totalSeats || 0;
    setDraggable(sb);
    sb.drawFromDimensions(onSeatEditHandler, onSeatingBlockEditHandler);
    return sb;
  }

  static async createSeatingBlockFromSavedState(
    seatingBlockSavedState: CreateSeatingBlockFromSavedStateInput,
    draggable: boolean,
    onSeatEditHandler: any,
    onSeatingBlockEditHandler: any,
    seat_prices: SeatPrice[],
  ) {
    const sb = new SeatingBlock();
    sb.interactive = true;
    sb.id = `${Math.random()}`;
    if (draggable) {
      setDraggable(sb);
    }
    sb.x = seatingBlockSavedState.x;
    sb.y = seatingBlockSavedState.y;
    sb.label = seatingBlockSavedState.label;
    sb.rowPatternLabelSide = seatingBlockSavedState.rowPatternLabelSide;
    sb.rows = seatingBlockSavedState.rows;
    sb.columns = seatingBlockSavedState.columns;
    sb.shape = seatingBlockSavedState.shape || SectionShape.RECTANGLE;
    sb.totalSeats = seatingBlockSavedState.totalSeats || 0;
    sb.circleRadius = seatingBlockSavedState.circleRadius || 30;
    if (seatingBlockSavedState.angle) {
      sb.angle = seatingBlockSavedState.angle;
    }
    let seatHeight = 0;
    let seatWidth = 0;
    for (const c of seatingBlockSavedState.children) {
      if (c.type === "Seat") {
        const seat = await Seat.createNonInteractiveSeat({
          is_accessible_seating: c.is_accessible_seating,
          seatType: c.seatType || SeatType.SEAT,
        });
        Object.assign(seat, c);
        sb.addChild(seat);
        const price = seat_prices.find((sp) => sp.seat_identifier === seat.id);
        if (price) {
          seat.price = price.amount;
          seat.currency_code = price.currency_code;
        }
        addSeatHoverLabels(seat, sb);
        addSeatEditOption(seat, sb, onSeatEditHandler);
        // Only show row markers for seats, not tables, and not for circular layouts
        if (seat.xIndex === 0 && seat.seatType === SeatType.SEAT && sb.shape !== SectionShape.CIRCLE) {
          sb.addChild(
            createRowMarker(
              seat.originalRowLabel,
              sb.rowPatternLabelSide === "left"
                ? -1 * seat.width
                : sb.columns * seat.width + 15,
              c.y + 2,
              onSeatingBlockEditHandler,
              sb,
            ),
          );
        }
        seatHeight = seat.height;
        seatWidth = seat.width;
      }
    }
    // Position header based on shape
    if (sb.shape === SectionShape.CIRCLE) {
      // Find actual center of the circle by averaging seat positions
      const seatChildren = seatingBlockSavedState.children.filter(c => c.type === 'Seat');
      if (seatChildren.length > 0) {
        let sumX = 0, sumY = 0;
        for (const seat of seatChildren) {
          sumX += seat.x;
          sumY += seat.y;
        }
        const centerX = sumX / seatChildren.length;
        const centerY = sumY / seatChildren.length;
        
        // Calculate radius from center to seats for proper positioning
        const firstSeat = seatChildren[0];
        const baseRadius = Math.sqrt(Math.pow(firstSeat.x - centerX, 2) + Math.pow(firstSeat.y - centerY, 2));
        
        // For tables, add extra distance to account for their larger visual size
        const seatType = firstSeat.seatType || SeatType.SEAT;
        const visualRadius = seatType === SeatType.TABLE ? baseRadius + 35 : baseRadius; // Tables extend further visually
        
        sb.addChild(createHeader(sb.label, centerX, centerY + visualRadius + 30));
      }
    } else {
      sb.addChild(createHeader(sb.label, 0, -1 * seatHeight));
    }
    return sb;
  }

  static async createSeatingBlockForSeatPicking(
    seatingBlockSavedState: CreateSeatingBlockFromSavedStateInput,
    seatAllocations: SeatAllocation[],
    draggable: boolean,
    showSeatingLabels: boolean,
    seat_prices: SeatPrice[],
  ) {
    const sb = new SeatingBlock();
    sb.interactive = false;
    sb.id = `${Math.random()}`;
    sb.x = seatingBlockSavedState.x;
    sb.y = seatingBlockSavedState.y;
    sb.columns = seatingBlockSavedState.columns;
    sb.label = seatingBlockSavedState.label;
    sb.shape = seatingBlockSavedState.shape || SectionShape.RECTANGLE;
    sb.totalSeats = seatingBlockSavedState.totalSeats || 0;
    sb.circleRadius = seatingBlockSavedState.circleRadius || 30;
    if (seatingBlockSavedState.angle) {
      sb.angle = seatingBlockSavedState.angle;
    }
    sb.rowPatternLabelSide = seatingBlockSavedState.rowPatternLabelSide;
    let seatHeight = 0;
    let seatWidth = 0;
    for (const c of seatingBlockSavedState.children) {
      if (c.type === "Seat") {
        const allocation = seatAllocations.find((sa) => sa.seatId === c.id);
        const seat = await Seat.createInteractiveSeat(
          c.id,
          c.seatNumber,
          allocation ? allocation.status : SeatStatus.OPEN,
          c.seatType || SeatType.SEAT,
        );
        Object.assign(seat, c);

        if (!draggable) {
          await seat.setDetailedTextures();
        }
        if (seat.visible) {
          const price = seat_prices.find(
            (sp) => sp.seat_identifier === seat.id,
          );
          let text;
          if (price) {
            seat.price = price.amount;
            seat.currency_code = price.currency_code;
            text = new Label(`${price.amount / 100}`, {
              fontFamily: "Arial",
              fontSize: 7,
              fill: 0x000000,
              align: "center",
            });
            text.interactive = false;
            text.eventMode = "none";
          }
          sb.addChild(seat);
          if (text) {
            sb.addChild(text);
            text.x = (seat.x + seat.x + seat.width) / 2 - 5;
            text.y = (seat.y + seat.y + seat.width) / 2 - 5;
          }
        }

        seatHeight = seat.height;
        seatWidth = seat.width;
        addSeatHoverLabels(seat, sb);
        // Only show row markers for seats, not tables, and not for circular layouts
        if (seat.xIndex === 0 && seat.seatType === SeatType.SEAT && sb.shape !== SectionShape.CIRCLE) {
          sb.addChild(
            createRowMarker(
              seat.originalRowLabel,
              sb.rowPatternLabelSide === "left"
                ? -1 * seatWidth
                : Number(sb.columns) * seatWidth + 10,
              c.y + 2,
            ),
          );
        }
      }
    }
    // Position header based on shape
    if (sb.shape === SectionShape.CIRCLE) {
      // Find actual center of the circle by averaging seat positions
      const seatChildren = seatingBlockSavedState.children.filter(c => c.type === 'Seat');
      if (seatChildren.length > 0) {
        let sumX = 0, sumY = 0;
        for (const seat of seatChildren) {
          sumX += seat.x;
          sumY += seat.y;
        }
        const centerX = sumX / seatChildren.length;
        const centerY = sumY / seatChildren.length;
        
        // Calculate radius from center to seats for proper positioning
        const firstSeat = seatChildren[0];
        const baseRadius = Math.sqrt(Math.pow(firstSeat.x - centerX, 2) + Math.pow(firstSeat.y - centerY, 2));
        
        // For tables, add extra distance to account for their larger visual size
        const seatType = firstSeat.seatType || SeatType.SEAT;
        const visualRadius = seatType === SeatType.TABLE ? baseRadius + 25 : baseRadius; // Tables extend further visually
        
        sb.addChild(createHeader(sb.label, centerX, centerY + visualRadius + 25));
      }
    } else {
      sb.addChild(createHeader(sb.label, 0, -1 * seatHeight));
    }
    return sb;
  }

  private async drawFromDimensions(
    onSeatEditHandler: any,
    onSeatingBlockEditHandler: any,
  ) {
    this.x = 50;
    this.y = 50;

    if (this.shape === SectionShape.CIRCLE) {
      await this.drawCircleLayout(onSeatEditHandler, onSeatingBlockEditHandler);
    } else {
      await this.drawRectangleLayout(onSeatEditHandler, onSeatingBlockEditHandler);
    }
  }

  async drawCircleLayout(onSeatEditHandler: any, onSeatingBlockEditHandler?: any) {
    const totalSeats = this.totalSeats;
    // Calculate tight spacing - seats should be just touching with small gap
    const seatSize = this.seatType === SeatType.TABLE ? 30 : 10; // Approximate seat width at scale
    const circumference = totalSeats * (seatSize + 2); // Small 2px gap between seats
    const radius = Math.max(this.circleRadius, circumference / (2 * Math.PI));
    this.circleRadius = radius; // Store the actual radius used
    
    const centerX = radius;
    const centerY = radius;
    let seatHeight = 0;

    for (let i = 0; i < totalSeats; i++) {
      const s = await Seat.createNonInteractiveSeat({ seatType: this.seatType });
      
      // Simple numbering for circle: 1, 2, 3, etc.
      s.xIndex = i;
      s.yIndex = 0;
      s.seatNumber = this.label + " " + (i + 1);
      s.rowLabel = this.label;
      s.seatLabel = (i + 1).toString();
      s.originalRowLabel = this.label;
      s.originalSeatLabel = (i + 1).toString();
      s.id = uuidv4();

      // Calculate position on circle
      const angle = (i / totalSeats) * 2 * Math.PI;
      s.x = centerX + Math.cos(angle) * radius;
      s.y = centerY + Math.sin(angle) * radius;

      seatHeight = s.height;
      this.addChild(s);
      addSeatHoverLabels(s, this);
      addSeatEditOption(s, this, onSeatEditHandler);
    }

    // Center the label underneath the circle - account for table visual size
    const visualRadius = this.seatType === SeatType.TABLE ? radius + 25 : radius; // Tables extend further visually
    this.addChild(createHeader(this.label, centerX, centerY + visualRadius + 25));
  }

  async drawRectangleLayout(onSeatEditHandler: any, onSeatingBlockEditHandler: any) {
    let x = 0;
    let y = 0;
    const seatNumberGenerator = new SeatNumberGenerator(
      this.rowPattern,
      this.columnPattern,
      this.rows,
      this.columns,
      this.manualRowPattern,
      this.manualColumnPattern,
    );
    let rowLabel = "";
    let seatHeight = 0;
    let seatWidth = 0;
    
    for (let i = 0; i < this.rows; i++) {
      for (let j = 0; j < this.columns; j++) {
        const s = await Seat.createNonInteractiveSeat({ seatType: this.seatType });
        const seatInfo = seatNumberGenerator.next();
        s.xIndex = j;
        s.yIndex = i;
        s.seatNumber = this.label + " " + seatInfo.row + seatInfo.seat;
        s.rowLabel = seatInfo.row;
        s.seatLabel = seatInfo.seat;
        s.originalRowLabel = seatInfo.row;
        s.originalSeatLabel = seatInfo.seat;
        rowLabel = s.originalRowLabel;
        s.id = uuidv4();
        s.x = x;
        s.y = y;
        seatHeight = s.height;
        seatWidth = s.width;
        this.addChild(s);
        addSeatHoverLabels(s, this);
        addSeatEditOption(s, this, onSeatEditHandler);
        x += s.width + 1;
      }
      // Only show row markers for seats, not tables
      if (this.seatType === SeatType.SEAT) {
        this.addChild(
          createRowMarker(
            rowLabel,
            this.rowPatternLabelSide === "left"
              ? -1 * seatWidth
              : this.columns * seatWidth + 10,
            y + 2,
            onSeatingBlockEditHandler,
            this,
          ),
        );
      }

      x = 0;
      y += seatHeight + 1;
    }
    this.addChild(createHeader(this.label, 0, -1 * seatHeight));
  }

  toJson(): any {
    return {
      id: this.id,
      type: this.type,
      label: this.label,
      angle: this.angle,
      rowPatternLabelSide: this.rowPatternLabelSide,
      columns: this.columns,
      rows: this.rows,
      shape: this.shape,
      totalSeats: this.totalSeats,
      circleRadius: this.circleRadius,
      x: this.x,
      y: this.y,
    };
  }
}
