import {Container} from "pixi.js";
import {Seat} from "./seat";
import {setDraggable} from "./make-draggable";

export interface SeatingBlockProps {
    rows: number
    columns: number
}
export class SeatingBlock extends Container {

    props: SeatingBlockProps

    constructor(props: SeatingBlockProps) {
        super();
        this.props = props
        this.interactive = true
        this.draw()
        setDraggable(this)
    }

    draw() {
        let x = 0
        let y = 0
        for (let i=0; i<this.props.rows; i++) {
            for (let j=0; j<this.props.columns; j++) {
                const s = new Seat({occupied: false})
                s.x = x
                s.y = y
                x += 25
                this.addChild(s)
            }
            x = 0
            y += 25
        }
    }

    toJson() {
        return {
            props: this.props,
            x: this.x,
            y: this.y
        }
    }
}