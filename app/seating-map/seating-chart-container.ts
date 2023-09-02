import {Container, FederatedPointerEvent, Sprite, Texture} from "pixi.js";
import {
    CreateSeatingBlockFromDimensionsInput,
    CreateSeatingBlockFromSavedStateInput,
    SeatingBlock
} from "./seating-block";
import {Serialized} from "./serialized";
import {Seat, SeatNumberAndId, SeatStatus, selectedImageUrl} from "./seat";
import {SeatAllocation} from "../../models/models";
import {Rubberband} from "./make-rubberband";
import GenericObject from "./generic-object";

export type OnAdminSeatSelectProps = {
    openSeats: Seat[]
    blockedSeats: Seat[]
}
const backgroundImageUrl = "https://i.imgur.com/mjeNKSi.png"
export class SeatingChartContainer extends Container {

    draggable: boolean
    showDeleteOptionOnObjects: boolean
    seatSelectionsRequired: number
    seatsSelected: SeatNumberAndId[] = []
    seatAllocations: SeatAllocation[]
    savedState: any[]
    onAdminSeatSelect?: (props: OnAdminSeatSelectProps) => void

    onSeatingChartUpdate: (seatsSelected: SeatNumberAndId[]) => undefined
    constructor({
                    selectable = false,
                    showDeleteOptionOnObjects = false,
                    seatSelectionsRequired = 0,
                    onSeatingChartUpdate = (s: SeatNumberAndId[]) => {console.log("not implemented"); return undefined},
                    seatAllocations = [],
                    savedState = [],
                    onAdminSeatSelect = (props: OnAdminSeatSelectProps) => console.log("not implemented")

}: {
        selectable?: boolean,
        draggable?: boolean,
        showDeleteOptionOnObjects?: boolean,
        onSeatingChartUpdate?: (seatsSelected: SeatNumberAndId[]) => undefined,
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
        this.draggable = !selectable
        this.showDeleteOptionOnObjects = showDeleteOptionOnObjects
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
        console.log("request to select", this.seatsSelected)
        return seat.status === SeatStatus.OPEN && !this.seatsSelected.map(s => s.seatId).includes(seat.id) && this.seatsSelected.length < this.seatSelectionsRequired
    }

    requestToUnselect(seat: Seat): boolean {
        console.log("request to unselect")
        return seat.status === SeatStatus.RESERVED_BY_CURRENT_CART && this.seatsSelected.map(s => s.seatId).includes(seat.id)
    }

    seatModified(seat: Seat, e: FederatedPointerEvent) {
        console.log("in seat modified ", seat)
        if (seat.status === SeatStatus.RESERVED_BY_CURRENT_CART) {
            console.log("seat was reserved, adding to seatsSelected ", seat.id)
            this.seatsSelected.push({seatId: seat.id, seatNumber: seat.seatNumber})
            this.onSeatingChartUpdate(this.seatsSelected)
        } else if (seat.status === SeatStatus.OPEN) {
            console.log("seat was unreserved, removing from seatsSelected ", seat.id)
            this.seatsSelected = this.seatsSelected.filter(item => item.seatId !== seat.id)
            this.onSeatingChartUpdate(this.seatsSelected)
        }
    }

    addObject(params: {type: string}) {
        if (params.type === 'washroom') {
            this.addChild(new GenericObject({url: 'https://i.imgur.com/9PfVBCf.png'}, true))
        } else if (params.type === 'stage') {
            this.addChild(new GenericObject({url: 'https://i.imgur.com/iFIB5c8.png'}, true))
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
            if (this.seatAllocations.length && s.type === 'SeatingBlock') {
                newElement = await SeatingBlock.createSeatingBlockForSeatPicking(s as CreateSeatingBlockFromSavedStateInput, this.seatAllocations, this.draggable)
            } else if (s.type === 'SeatingBlock') {
                newElement = await SeatingBlock.createSeatingBlockFromSavedState(s as CreateSeatingBlockFromSavedStateInput, this.draggable)
            } else if (s.type === 'GenericObject') {
                newElement = new GenericObject(s, this.showDeleteOptionOnObjects)
            }
            if (newElement) {
                this.addChild(newElement)
            }
        }
    }

    toJson(): any {
        let result: Serialized[] = []
        this.internalSave(this.children, result)
        console.log("result is ", result)
        return result
    }

    internalSave(children: any, json: Serialized[]) {
        for (const c of children) {
            if (c.toJson) {
                const j = c.toJson()
                console.log("j is ", j)
                j.children = []
                json.push(j)
                this.internalSave(c.children, j.children)
            }
        }
    }

}