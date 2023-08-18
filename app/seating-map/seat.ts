"use client"
import {Sprite, Texture} from "pixi.js";
import {Serialized} from "./serialized";

export class Seat extends Sprite {

    static type: string = 'Seat'

    static async createNonInteractiveSeat(): Promise<Seat> {
        const seat = new Seat()
        seat.scale = {x: .15, y: .15}
        seat.texture = await Texture.fromURL('https://i.imgur.com/kCHY0kV.png') // occupied: https://i.imgur.com/SvETeIl.png
        return seat
    }

    toJson(): Serialized {
        return {
            type: Seat.type,
            x: this.x,
            y: this.y,
            scale: {
                x: this.scale.x,
                y: this.scale.y
            }
        }
    }
}