import {
    Account, Participant,
    ReminderNotificationStrategy,
    SeatAllocation,
    SeatingChart,
    SeatPrice,
    ServiceFeeStrategy,
    VariantParticipant
} from "./models";


export declare module '@medusajs/medusa/dist/models/user' {
    declare interface User {
        participant: Participant
    }
}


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
        serviceFeeStrategy: ServiceFeeStrategy
        customerPaysPrice: number
        reminderNotificationStrategy: ReminderNotificationStrategy
        reminderMessage: string
    }
}

export declare module '@medusajs/medusa/dist/models/product' {
    declare interface Product {
        account: Account
    }
}
