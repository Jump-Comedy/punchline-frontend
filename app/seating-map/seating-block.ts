import {Container, FederatedPointerEvent} from "pixi.js";
import {Seat, SeatStatus} from "./seat";
import {setDraggable} from "./make-draggable";
import {Serialized} from "./serialized";
import {SeatAllocation} from "../../models/models";
import {SeatNumberGenerator} from "./seat-number-generator";
import {Label} from "./label";
import {v4 as uuidv4} from 'uuid';
import {ActionButton} from "./action-button";

export enum ColumnPattern {
    A_Z = "A-Z",
    Z_A = "Z-A",
    NUMERIC = "1,2,3",
    NUMERIC_REVERSE = "3,2,1",
    MANUAL = "manual"
}

export enum RowPattern {
    A_Z = "A-Z",
    Z_A = "Z-A",
    NUMERIC = "1,2,3",
    NUMERIC_REVERSE = "3,2,1",
    MANUAL = "manual"
}

export interface CreateSeatingBlockFromDimensionsInput {
    rows: number
    columns: number
    label: string
    columnPattern: ColumnPattern
    rowPattern: RowPattern
    manualRowPattern: string
    manualColumnPattern: string
}
export type TwoD = {
    x: number
    y: number
}

export type CreateSeatingBlockFromSavedStateInput = TwoD &  {
    children: any[]
    type?: string
}

export class SeatingBlock extends Container {
    type: string = "SeatingBlock"
    id: string = ""
    label: string = ""
    rows: number = 0
    columns: number = 0
    columnPattern: ColumnPattern = ColumnPattern.NUMERIC
    rowPattern: RowPattern = RowPattern.A_Z
    manualRowPattern: string = ""
    manualColumnPattern: string = ""
    static createFromDimensions(props: CreateSeatingBlockFromDimensionsInput) {
        const sb = new SeatingBlock()
        sb.label = props.label
        sb.interactive = true
        sb.rows = props.rows
        sb.columns = props.columns
        sb.rowPattern = props.rowPattern
        sb.columnPattern = props.columnPattern
        sb.manualRowPattern = props.manualRowPattern
        sb.manualColumnPattern = props.manualColumnPattern
        setDraggable(sb)
        sb.drawFromDimensions()
        return sb
    }

    static async createSeatingBlockFromSavedState(seatingBlockSavedState: CreateSeatingBlockFromSavedStateInput, draggable: boolean) {
        const sb = new SeatingBlock()
        sb.interactive = true
        sb.id = `${Math.random()}`
        if (draggable) {
            setDraggable(sb)
            sb.addDeleteButton()
        }
        sb.x = seatingBlockSavedState.x
        sb.y = seatingBlockSavedState.y
        for (const c of seatingBlockSavedState.children) {
            if (c.type === 'Seat') {
                const seat = await Seat.createNonInteractiveSeat()
                seat.id = c.id
                seat.x = c.x
                seat.y = c.y
                sb.addChild(seat)
            } else if (c.type === 'Label') {
                const text = new Label(c.text, c.style)
                text.x = c.x
                text.y = c.y
                sb.addChild(text)
            }
        }
        return sb
    }

    static async createSeatingBlockForSeatPicking(seatingBlockSavedState: CreateSeatingBlockFromSavedStateInput,
                                                  seatAllocations: SeatAllocation[], draggable: boolean, showSeatingLabels: boolean) {
        const sb = new SeatingBlock()
        sb.interactive = false
        sb.id = `${Math.random()}`
        sb.x = seatingBlockSavedState.x
        sb.y = seatingBlockSavedState.y
        for (const c of seatingBlockSavedState.children) {
            if (c.type === 'Seat') {
                const allocation = seatAllocations.find(sa => sa.seatId === c.id)
                const seat = await Seat.createInteractiveSeat(c.id,  c.seatNumber,allocation ? allocation.status : SeatStatus.OPEN)
                seat.x = c.x
                seat.y = c.y
                if (!draggable) {
                    await seat.setDetailedTextures()
                }
                sb.addChild(seat)
            } else if (c.type === 'Label' && showSeatingLabels) {
                const text = new Label(c.text, c.style)
                text.x = c.x
                text.y = c.y
                sb.addChild(text)
            }
        }
        return sb
    }

    private async drawFromDimensions() {
        this.x = 50
        this.y = 50
        let x = 0
        let y = 0
        let lastResult
        const seatNumberGenerator = new SeatNumberGenerator(this.rowPattern, this.columnPattern, this.rows, this.columns, this.manualRowPattern, this.manualColumnPattern)
        for (let i=0; i<this.rows; i++) {
            for (let j=0; j<this.columns; j++) {
                const s = await Seat.createNonInteractiveSeat()
                const seatInfo = seatNumberGenerator.next()
                lastResult = seatInfo
                s.seatNumber = this.label + ' ' + seatInfo.row + seatInfo.seat
                s.id = uuidv4()
                s.x = x
                s.y = y
                x += 16
                this.addChild(s)
            }
            x = 0
            y += 16
        }
        const columnLabels = seatNumberGenerator.getColumnLabels()
        const rowLabels = seatNumberGenerator.getRowLabels()
        for (let i=0; i<rowLabels.length; i++) {
            const text = new Label(rowLabels[i], {
                fontFamily: 'Arial',
                fontSize: 13,
                fill: 0x000000,
                align: 'center',

            })
            text.x = -15
            text.y = i*16
            this.addChild(text)
        }
        for (let i=0; i<columnLabels.length; i++) {
            const text = new Label(columnLabels[i], {
                fontFamily: 'Arial',
                fontSize: 13,
                fill: 0x000000,
                align: 'center',

            })
            text.x = i*16 + 3
            text.y = -20
            this.addChild(text)
        }
        const header = new Label(this.label, {
            fontFamily: 'Arial',
            fontSize: 16,
            fill: 0x000000,
            align: 'center',

        })
        header.x = -45
        header.y = -45
        this.addChild(header)
        this.addDeleteButton()

    }

    addDeleteButton() {
        const deleteButton = new ActionButton("Delete", {
            fontFamily: 'Arial',
            fontSize: 12,
            fill: 0x000000,
            align: 'center',

        })
        deleteButton.x = -45
        deleteButton.y = -65
        deleteButton.interactive = true
        deleteButton.on('pointerdown', (e: FederatedPointerEvent) => {
            e.stopPropagation()
            this.parent.removeChild(this)
        })
        this.addChild(deleteButton)
    }

    toJson(): Serialized {
        return {
            id: this.id,
            type: this.type,
            x: this.x,
            y: this.y
        }
    }
}