"use client";
import { FederatedPointerEvent, Sprite, Texture } from "pixi.js";
import { SeatingChartContainer } from "./seating-chart-container";
import { v4 as uuidv4 } from "uuid";
export const occupiedImageUrl = "https://i.imgur.com/SvETeIl.png";
export const openImageUrl = "https://i.imgur.com/kCHY0kV.png";
export const selectedImageUrl = "https://i.imgur.com/5BmurRv.png";
export const blockedImageUrl = "https://i.imgur.com/maoMyjo.png";
export const reservedImageUrl = "https://i.imgur.com/EMNadzc.png";
export const accessibleSeatingUrl = "https://i.imgur.com/193tHOn.png";

// Table icon URLs - replace with actual table icons
export const tableOpenImageUrl = "https://i.imgur.com/xnnKnep.png"; // PLACEHOLDER - replace with table open icon
export const tableOccupiedImageUrl = "https://i.imgur.com/ZVHtpMH.png"; // PLACEHOLDER - replace with table occupied icon
export const tableSelectedImageUrl = "https://i.imgur.com/biAgXAJ.png"; // PLACEHOLDER - replace with table selected icon
export const tableBlockedImageUrl = "https://i.imgur.com/jOjRWz4.png"; // PLACEHOLDER - replace with table blocked icon
export const tableReservedImageUrl = "https://i.imgur.com/ZVHtpMH.png"; // PLACEHOLDER - replace with table reserved icon

export enum SeatStatus {
  OPEN = "open",
  BLOCKED = "blocked",
  TAKEN = "taken",
  RESERVED = "reserved",
  RESERVED_BY_CURRENT_CART = "selected",
}

export enum SeatType {
  SEAT = "seat",
  TABLE = "table",
}

export type SeatNumberAndId = {
  seatNumber: string;
  seatId: string;
};

export class Seat extends Sprite {
  status: SeatStatus = SeatStatus.OPEN;
  id: string = "";
  seatNumber: string = "";
  price: number = 0;
  currency_code: string = "";
  rowLabel: string = "";
  is_accessible_seating: boolean = false;
  seatLabel: string = "";
  originalRowLabel: string = "";
  originalSeatLabel: string = "";
  xIndex = 0;
  yIndex = 0;
  editing = false;
  seatType: SeatType = SeatType.SEAT;

  constructor() {
    super();
    this.on("pointerdown", this.seatClicked);
  }

  seatClicked(e: FederatedPointerEvent) {
    const container = this.parent?.parent as SeatingChartContainer;
    if (container.requestToSelect(this)) {
      this.status = SeatStatus.RESERVED_BY_CURRENT_CART;
      container.seatModified(this, e);
      this.setTexture();
    } else if (container.requestToUnselect(this)) {
      this.status = SeatStatus.OPEN;
      container.seatModified(this, e);
      this.setTexture();
    }
  }

  static async createNonInteractiveSeat(options?: {
    is_accessible_seating?: boolean;
    seatType?: SeatType;
  }): Promise<Seat> {
    const seat = new Seat();
    seat.status = SeatStatus.OPEN;
    seat.interactive = true;
    seat.id = uuidv4();
    seat.seatType = options?.seatType || SeatType.SEAT;
    seat.scale = { 
      x: seat.seatType === SeatType.TABLE ? 0.3 : 0.1, 
      y: seat.seatType === SeatType.TABLE ? 0.3 : 0.1 
    };
    
    let imageUrl = openImageUrl;
    if (options?.is_accessible_seating) {
      imageUrl = accessibleSeatingUrl;
    } else if (seat.seatType === SeatType.TABLE) {
      imageUrl = tableOpenImageUrl;
    }
    
    seat.texture = await Texture.fromURL(imageUrl);
    return seat;
  }

  static async createInteractiveSeat(
    id: string,
    seatNumber: string,
    status: SeatStatus,
    seatType?: SeatType,
  ): Promise<Seat> {
    const seat = new Seat();
    seat.status = status;
    seat.interactive = true;
    seat.id = id;
    seat.seatNumber = seatNumber;
    seat.seatType = seatType || SeatType.SEAT;
    seat.scale = { 
      x: seat.seatType === SeatType.TABLE ? 0.3 : 0.1, 
      y: seat.seatType === SeatType.TABLE ? 0.3 : 0.1 
    };
    seat.setTexture();
    return seat;
  }

  setStatus(status: SeatStatus) {
    this.status = status;
    this.setTexture();
  }

  private async setTexture() {
    if (this.seatType === SeatType.TABLE) {
      // Use table icons
      if (this.status === SeatStatus.RESERVED_BY_CURRENT_CART) {
        this.texture = await Texture.fromURL(tableSelectedImageUrl);
      } else if (this.status === SeatStatus.OPEN) {
        this.texture = await Texture.fromURL(tableOpenImageUrl);
      } else {
        this.texture = await Texture.fromURL(tableOccupiedImageUrl);
      }
    } else {
      // Use seat icons
      if (this.status === SeatStatus.RESERVED_BY_CURRENT_CART) {
        this.texture = await Texture.fromURL(selectedImageUrl);
      } else if (this.status === SeatStatus.OPEN) {
        this.texture = await Texture.fromURL(
          this.is_accessible_seating ? accessibleSeatingUrl : openImageUrl,
        );
      } else {
        this.texture = await Texture.fromURL(occupiedImageUrl);
      }
    }
  }

  toJson(): any {
    return {
      id: this.id,
      seatNumber: this.seatNumber,
      rowLabel: this.rowLabel,
      seatLabel: this.seatLabel,
      originalRowLabel: this.originalRowLabel,
      originalSeatLabel: this.originalSeatLabel,
      xIndex: this.xIndex,
      yIndex: this.yIndex,
      visible: this.visible,
      type: "Seat",
      is_accessible_seating: this.is_accessible_seating,
      seatType: this.seatType,
      x: this.x,
      y: this.y,
      scale: {
        x: this.scale.x,
        y: this.scale.y,
      },
    };
  }

  async setDetailedTextures() {
    if (this.seatType === SeatType.TABLE) {
      // Use table icons
      if (
        this.status === SeatStatus.RESERVED_BY_CURRENT_CART ||
        this.status == SeatStatus.RESERVED
      ) {
        this.texture = await Texture.fromURL(tableReservedImageUrl);
      } else if (this.status === SeatStatus.OPEN) {
        this.texture = await Texture.fromURL(tableOpenImageUrl);
      } else if (this.status === SeatStatus.BLOCKED) {
        this.texture = await Texture.fromURL(tableBlockedImageUrl);
      } else if (this.status === SeatStatus.TAKEN) {
        this.texture = await Texture.fromURL(tableOccupiedImageUrl);
      }
    } else {
      // Use seat icons
      if (
        this.status === SeatStatus.RESERVED_BY_CURRENT_CART ||
        this.status == SeatStatus.RESERVED
      ) {
        this.texture = await Texture.fromURL(reservedImageUrl);
      } else if (this.status === SeatStatus.OPEN) {
        this.texture = await Texture.fromURL(
          this.is_accessible_seating ? accessibleSeatingUrl : openImageUrl,
        );
      } else if (this.status === SeatStatus.BLOCKED) {
        this.texture = await Texture.fromURL(blockedImageUrl);
      } else if (this.status === SeatStatus.TAKEN) {
        this.texture = await Texture.fromURL(occupiedImageUrl);
      }
    }
  }
}
