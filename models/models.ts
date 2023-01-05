import {Order, Product as MedusaProduct, ProductVariant} from "@medusajs/medusa";

export interface VenueArrangement {
    id: string
    name: string
}

export interface Currency {
    code: string
}

export interface Ticket {
    id: string;
    variant: ProductVariant;
    order: Order
    status: string;
}