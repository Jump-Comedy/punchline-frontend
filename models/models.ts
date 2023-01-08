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

export type PaginationCallInput = {
    limit: number
    offset: number
}

export const defaultPaginationCallInput: PaginationCallInput = {
    limit: 10,
    offset: 0
}

export type PaginationContext = PaginationCallInput & {
    count: number
}

export type PaginatedList<T> = PaginationContext & {
    items: T[]
}

