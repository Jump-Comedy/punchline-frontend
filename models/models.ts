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

export class StoreUser {
    customer: Customer | undefined

    isLoggedIn(): boolean {
        return this.customer !== undefined
    }

    setCustomer(customer: Customer) {
        this.customer = customer
    }

    getCustomer(): Customer | undefined {
        return this.customer
    }

    getEmail(): string {
        if (this.customer) {
            return this.customer.email
        } else {
            return ""
        }
    }

}

export const INITIATED_AUTH_FROM_PATH = "initiatedAuthFromPath";