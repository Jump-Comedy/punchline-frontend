import {useSelector} from "react-redux";
import {selectCartState} from "../store/cart-slice";
import {Cart} from "@medusajs/medusa";
import {useEffect, useState} from "react";
import {Product, ProductsByRegion} from "../models/models";

export function useRegionalProducts(productsByRegion: ProductsByRegion[]) {
    const cart = useSelector(selectCartState) as Cart
    const [products, setProducts] = useState<Product[]>([])
    useEffect(() => {
        if (!cart || !cart.region) return
        const found = productsByRegion.find(pbr => pbr.region.id === cart.region.id)
        if (found) {
            setProducts(found.products)
        }
    }, [cart?.region])

    return products
}