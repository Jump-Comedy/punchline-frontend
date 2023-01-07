import {Order, ProductVariant} from "@medusajs/medusa";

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

export type PaginationContext = {
    limit: number
    offset: number
    count: number
}

export type PaginatedList<T> = PaginationContext & {
    items: T[]
}

