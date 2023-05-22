import {Product, ProductVariant} from "../models/models";
import {CartCustomerValues} from "../app/store/cart/page";
import {object, string} from "yup";
import Medusa from "@medusajs/medusa-js";
import {Cart} from "@medusajs/medusa";

export const isVariantInStock = (variant: ProductVariant) => {
    return variant.manage_inventory && variant.inventory_quantity !== 0;
}

export const isProductInStock = (product: Product) => {
    return product.activeVariants.find(v => isVariantInStock(v)) !== undefined
}

export const validateCustomerCartFields = (values: CartCustomerValues) => {
    let customerSchema = object({
        email: string().required("Email is required.").email("Email is required."),
        firstName: string().required("First name is required."),
        lastName: string().required("Last name is required.")
    })
    customerSchema.validateSync(values, {abortEarly: false})
}

export const createCustomer = async (values: CartCustomerValues, cartId: string, medusa: Medusa) => {
    let newCustomer
    try {
        const response = await medusa.customers.create({
            email: values.email,
            first_name: values.firstName,
            last_name: values.lastName,
            password: Math.random() + ''
        })
        newCustomer = response.customer
    } catch (e: any) {
        // could not create customer
    }
    if (newCustomer) {
        await medusa.carts.update(cartId, {
            customer_id:  newCustomer.id
        })
    } else {
        await medusa.carts.update(cartId, {
            email: values.email
        })
    }
}

export const getItemCount = (cart: Partial<Cart>) => {
    if (!cart || !cart.items) return 0;
    return cart.items.reduce((total, currentValue, currentIndex, arr) => {
        return total + currentValue.quantity
    }, 0)
}