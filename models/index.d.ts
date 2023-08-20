import {SeatingChart, VariantParticipant} from "./models";

export declare module '@medusajs/medusa/dist/models/product-variant' {
    declare interface ProductVariant {
        variantParticipants: VariantParticipant[]
        seatingChart: SeatingChart
    }
}