import * as PIXI from "pixi.js";
import { Container } from "pixi.js";
import { Seat } from "./seat";

export class Rubberband {
  startMousePoint?: PIXI.Point;
  currentMousePoint?: PIXI.Point;
  mainObject: Container;
  dragging = 0;
  selection: any;
  containsSeatsCallback: (seats: Seat[]) => void;
  boundOnDragStart;
  boundOnDragEnd;
  boundOnDragMove;
  constructor(obj: Container, containsSeatsCallback: (seats: Seat[]) => void) {
    this.mainObject = obj;
    this.boundOnDragStart = this.onDragStart.bind(this);
    this.boundOnDragEnd = this.onDragEnd.bind(this);
    this.boundOnDragMove = this.onDragMove.bind(this);
    this.mainObject
      .on("pointerdown", this.boundOnDragStart)
      .on("pointerup", this.boundOnDragEnd)
      .on("pointerupoutside", this.boundOnDragEnd)
      .on("pointermove", this.boundOnDragMove);
    this.containsSeatsCallback = containsSeatsCallback;
  }

  async destroy() {
    this.mainObject
      .off("pointerdown", this.boundOnDragStart)
      .off("pointerup", this.boundOnDragEnd)
      .off("pointerupoutside", this.boundOnDragEnd)
      .off("pointermove", this.boundOnDragMove);
  }

  private onDragStart(event: PIXI.FederatedPointerEvent) {
    this.dragging = 1;
    this.startMousePoint = event.getLocalPosition(this.mainObject);
    event.stopPropagation();
  }

  private onDragEnd(event: PIXI.FederatedPointerEvent) {
    if (!this.dragging) return;
    this.dragging = 0;
    const seats = [];
    if (this.selection) {
      const bounds = this.selection.geometry.bounds;
      if (this.mainObject.children) {
        for (const sb of this.mainObject.children) {
          if (sb.children) {
            for (const seat of sb.children) {
              if (seat instanceof Seat) {
                const seatPosition =
                  this.calculateSeatPositionRelativeToViewport(seat);
                const seatCenterX = seatPosition.x + seat.width / 2;
                const seatCenterY = seatPosition.y + seat.height / 2;
                if (
                  seatCenterX < bounds.maxX &&
                  seatCenterX > bounds.minX &&
                  seatCenterY < bounds.maxY &&
                  seatCenterY > bounds.minY
                ) {
                  seats.push(seat);
                }
              }
            }
          }
        }
      }
      this.mainObject.removeChild(this.selection);
      this.selection = null;
    }
    this.containsSeatsCallback(seats);
  }

  private onDragMove(event: PIXI.FederatedPointerEvent) {
    if (!this.dragging || !this.startMousePoint || !this.mainObject) return;
    this.currentMousePoint = event.getLocalPosition(this.mainObject);
    const x = Math.min(this.startMousePoint.x, this.currentMousePoint.x);
    const y = Math.min(this.startMousePoint.y, this.currentMousePoint.y);
    const width =
      Math.max(this.startMousePoint.x, this.currentMousePoint.x) - x;
    const height =
      Math.max(this.startMousePoint.y, this.currentMousePoint.y) - y;

    if (this.selection) {
      this.mainObject.removeChild(this.selection);
      this.selection = null;
    }
    this.selection = new PIXI.Graphics();
    this.selection.alpha = 0.2;
    this.selection.beginFill(0xff0000);
    this.mainObject.addChild(this.selection);
    this.selection.drawRect(x, y, width, height);
  }

  calculateSeatPositionRelativeToViewport(seat: Seat) {
    // The object's local position within the viewport
    let localPosition = seat.toGlobal(this.mainObject);
    const viewport = this.mainObject.parent;
    // Get the viewport's current translation and scale
    let viewportTransform = {
      x: viewport.x,
      y: viewport.y,
      scaleX: viewport.scale.x,
      scaleY: viewport.scale.y,
    };

    // Calculate the new global position after panning
    let globalX =
      (localPosition.x + viewportTransform.x * -1) / viewportTransform.scaleX;
    let globalY =
      (localPosition.y + viewportTransform.scaleY + viewportTransform.y * -1) /
      viewportTransform.scaleY;

    return { x: globalX, y: globalY };
  }
}
