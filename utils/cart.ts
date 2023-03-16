import {Product, ProductVariant} from "../models/models";

export const isVariantInStock = (variant: ProductVariant) => {
    return variant.manage_inventory && variant.inventory_quantity !== 0;
}

export const isProductInStock = (product: Product) => {
    return product.activeVariants.find(v => isVariantInStock(v)) !== undefined
}