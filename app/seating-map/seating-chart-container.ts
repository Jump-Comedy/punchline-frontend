import {Container, FederatedPointerEvent, Sprite, Texture} from "pixi.js";
import {
    CreateSeatingBlockFromDimensionsInput,
    CreateSeatingBlockFromSavedStateInput,
    SeatingBlock
} from "./seating-block";
import {Serialized} from "./serialized";
import {Seat, SeatStatus, selectedImageUrl} from "./seat";
import {SeatAllocation} from "../../models/models";
import {Rubberband} from "./make-rubberband";
export type OnAdminSeatSelectProps = {
    openSeats: Seat[]
    blockedSeats: Seat[]
}
const backgroundImageUrl = "https://images.unsplash.com/flagged/photo-1593005510329-8a4035a7238f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxleHBsb3JlLWZlZWR8N3x8fGVufDB8fHx8fA%3D%3D&w=1000&q=80"
export class SeatingChartContainer extends Container {

    seatSelectionsRequired: number
    seatsSelected: string[] = []
    seatAllocations: SeatAllocation[]
    savedState: CreateSeatingBlockFromSavedStateInput[]
    onAdminSeatSelect?: (props: OnAdminSeatSelectProps) => void

    onSeatingChartUpdate: (seatsSelected: string[]) => undefined
    constructor({
                    selectable = false,
                    seatSelectionsRequired = 0,
                    onSeatingChartUpdate = (s: string[]) => {console.log("not implemented"); return undefined},
                    seatAllocations = [],
                    savedState = [],
                    onAdminSeatSelect = (props: OnAdminSeatSelectProps) => console.log("not implemented")

}: {
        selectable?: boolean,
        onSeatingChartUpdate?: (seatsSelected: string[]) => undefined,
        seatSelectionsRequired?: number,
        seatAllocations?: SeatAllocation[],
        savedState?: CreateSeatingBlockFromSavedStateInput[],
        onAdminSeatSelect?: (props: OnAdminSeatSelectProps) => void

    }) {
        super();
        this.savedState = savedState
        this.seatAllocations = seatAllocations
        this.seatSelectionsRequired = seatSelectionsRequired
        this.interactive = true
        this.onSeatingChartUpdate = onSeatingChartUpdate
        this.onAdminSeatSelect = onAdminSeatSelect
        Texture.fromURL(backgroundImageUrl).then(res => {
            const sprite = new Sprite(res)
            this.addChild(sprite)
            if (this.savedState) {
                this.load()
            }
        }).catch(e => console.log(e))

        if (selectable) {
            new Rubberband(this, this.containsSeatsCallback.bind(this))
        }
    }

    async containsSeatsCallback(seats: Seat[]) {
        let oldTextures: Texture[] = []
        const blockedAndOpenSeats = seats.filter(s => s.status === SeatStatus.OPEN || s.status === SeatStatus.BLOCKED)
        for (const s of blockedAndOpenSeats) {
            oldTextures.push(s.texture)
            s.texture = await Texture.fromURL(selectedImageUrl)
        }
        this.on('pointerdown', (event) => {
            if (!oldTextures.length) return
            for (const s of blockedAndOpenSeats) {
                s.texture = oldTextures.shift() as Texture
            }
        })

        if (this.onAdminSeatSelect) {
            const openSeats = blockedAndOpenSeats.filter(s => s.status === SeatStatus.OPEN)
            const blockedSeats = blockedAndOpenSeats.filter(s => s.status === SeatStatus.BLOCKED)
            this.onAdminSeatSelect({
                blockedSeats,
                openSeats
            })
        }

    }

    requestToSelect(seat: Seat): boolean {
        console.log("request to select")
        return seat.status === SeatStatus.OPEN && !this.seatsSelected.includes(seat.id) && this.seatsSelected.length < this.seatSelectionsRequired
    }

    requestToUnselect(seat: Seat): boolean {
        console.log("request to unselect")
        return seat.status === SeatStatus.RESERVED_BY_CURRENT_CART && this.seatsSelected.includes(seat.id)
    }

    seatModified(seat: Seat, e: FederatedPointerEvent) {
        console.log("in seat modified ")
        if (seat.status === SeatStatus.RESERVED_BY_CURRENT_CART) {
            console.log("seat was reserved, adding to seatsSelected ", seat.id)
            this.seatsSelected.push(seat.id)
            this.onSeatingChartUpdate(this.seatsSelected)
        } else if (seat.status === SeatStatus.OPEN) {
            console.log("seat was unreserved, removing from seatsSelected ", seat.id)
            this.seatsSelected = this.seatsSelected.filter(item => item !== seat.id)
            this.onSeatingChartUpdate(this.seatsSelected)
        }
    }

    addSeatingBlock(values: CreateSeatingBlockFromDimensionsInput) {
        console.log("adding seat l")
        const block = SeatingBlock.createFromDimensions(values)
        this.addChild(block)
    }

    async load() {
        console.log("loading....")
        for (const s of this.savedState) {
            let newElement
            if (this.seatAllocations.length) {
                newElement = await SeatingBlock.createSeatingBlockFromSeatPicking(s as CreateSeatingBlockFromSavedStateInput, this.seatAllocations)
            } else {
                newElement = await SeatingBlock.createSeatingBlockFromSavedState(s as CreateSeatingBlockFromSavedStateInput)
            }
            this.addChild(newElement)
        }
    }

    toJson(): any {
        let result: Serialized[] = []
        this.internalSave(this.children, result)
        return result
    }

    internalSave(children: any, json: Serialized[]) {
        for (const c of children) {
            if (c.toJson) {
                const j = c.toJson()
                j.children = []
                json.push(j)
                this.internalSave(c.children, j.children)
            }
        }
    }

}