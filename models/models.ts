import {Customer, Order, ProductVariant} from "@medusajs/medusa";
import {PaginationInput} from "../hooks/pagination";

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

export type PaginationContext = PaginationInput & {
    count: number
}

export type PaginatedList<T> = PaginationContext & {
    items: T[]
}

export type AuthError = {
    code?: string
    message: string
    type: string
}

export type StoreUser = {
    customer: Customer | undefined
    isLoggedIn: boolean
    email: string | undefined
}

export const INITIATED_AUTH_FROM_PATH = "initiatedAuthFromPath";

export function classNames(...classes: any) {
    return classes.filter(Boolean).join(' ')
}