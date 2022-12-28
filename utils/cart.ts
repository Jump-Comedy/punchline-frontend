import {Product, ProductVariant} from "@medusajs/medusa";

export const isVariantInStock = (variant: ProductVariant) => {
    return variant.manage_inventory && variant.inventory_quantity !== 0;
}

export const isProductInStock = (product: Product) => {
    return product.variants.find(v => isVariantInStock(v)) !== undefined
}