import {Container} from "pixi.js";
import {Seat, SeatStatus} from "./seat";
import {setDraggable} from "./make-draggable";
import {Serialized} from "./serialized";
import {SeatAllocation} from "../../models/models";

export interface CreateSeatingBlockFromDimensionsInput {
    rows: number
    columns: number
}
export type TwoD = {
    x: number
    y: number
}

export type CreateSeatingBlockFromSavedStateInput = TwoD &  {
    children: Seat[]
}

export class SeatingBlock extends Container {
    static type = "SeatingBlock"
    id: string = ""
    static createFromDimensions(props: CreateSeatingBlockFromDimensionsInput) {
        const sb = new SeatingBlock()
        sb.interactive = true
        setDraggable(sb)
        sb.drawFromDimensions(props.rows, props.columns)
        return sb
    }

    static async createSeatingBlockFromSavedState(seatingBlockSavedState: CreateSeatingBlockFromSavedStateInput) {
        const sb = new SeatingBlock()
        sb.interactive = true
        sb.id = `${Math.random()}`
        setDraggable(sb)
        sb.x = seatingBlockSavedState.x
        sb.y = seatingBlockSavedState.y
        for (const c of seatingBlockSavedState.children) {
            const seat = await Seat.createNonInteractiveSeat()
            seat.id = c.id
            seat.x = c.x
            seat.y = c.y
            sb.addChild(seat)
        }
        return sb
    }

    static async createSeatingBlockFromSeatPicking(seatingBlockSavedState: CreateSeatingBlockFromSavedStateInput,
                                                   seatAllocations: SeatAllocation[]) {
        const sb = new SeatingBlock()
        sb.interactive = false
        sb.id = `${Math.random()}`
        sb.x = seatingBlockSavedState.x
        sb.y = seatingBlockSavedState.y
        for (const c of seatingBlockSavedState.children) {
            const allocation = seatAllocations.find(sa => sa.seatNumber === c.id)
            const seat = await Seat.createInteractiveSeat(c.id, allocation ? allocation.status : SeatStatus.OPEN)
            seat.x = c.x
            seat.y = c.y
            sb.addChild(seat)
        }
        return sb
    }

    private async drawFromDimensions(rows: number, columns: number) {
        let x = 0
        let y = 0
        for (let i=0; i<rows; i++) {
            for (let j=0; j<columns; j++) {
                const s = await Seat.createNonInteractiveSeat()
                s.x = x
                s.y = y
                x += 25
                this.addChild(s)
            }
            x = 0
            y += 25
        }
    }

    toJson(): Serialized {
        return {
            id: this.id,
            type: SeatingBlock.type,
            x: this.x,
            y: this.y
        }
    }
}