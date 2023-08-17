import {Sprite, Texture} from "pixi.js";
import * as PIXI from "pixi.js";
const availablePng = Texture.from('https://i.imgur.com/kCHY0kV.png')
const occupiedPng = Texture.from('https://i.imgur.com/SvETeIl.png')
export interface SeatProps {
    occupied: boolean
}
export class Seat extends Sprite {

    props: SeatProps

    constructor(props: SeatProps) {
        super();
        this.props = props
        this.interactive = true
        this.scale = {x: .15, y: .15}
        this.texture = this.props.occupied ? occupiedPng : availablePng
        this.on('click', this.toggleSeat)
    }

    private toggleSeat(e: PIXI.FederatedPointerEvent) {
        this.props.occupied = !this.props.occupied;
        (e.currentTarget as Sprite).texture = this.props.occupied ? occupiedPng : availablePng
    }

    toJson() {
        return {
            props: this.props,
            x: this.x,
            y: this.y
        }
    }
}