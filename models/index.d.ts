import {Account, Product, ProductVariant, SeatAllocation, SeatingChart, SeatPrice, VariantParticipant} from "./models";

export declare module '@medusajs/medusa/dist/models/product-variant' {
    declare interface ProductVariant {
        variantParticipants: VariantParticipant[]
        seatingChart: SeatingChart
        seatAllocations: SeatAllocation[]
        seatPrices: SeatPrice[]
        startAt: Date
        endAt: Date
        startsAt: string
        lowInventoryWarningThreshold: number
        ticketsSoldCount: number
        startsAtUtc: Date
    }
}

export declare module '@medusajs/medusa/dist/models/product' {
    declare interface Product {
        account: Account
    }
}
