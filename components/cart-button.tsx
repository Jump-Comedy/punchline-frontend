import {ShoppingCartIcon} from "@heroicons/react/outline";
import Link from "next/link";
import React from "react";
import {useSelector} from "react-redux";
import {selectCartState} from "../store/cart-slice";
import {Cart} from "@medusajs/medusa";

export default function CartButton() {
    const cart = useSelector(selectCartState) as Cart;

    const getItemCount = (cart: Partial<Cart>) => {
        if (!cart || !cart.items) return 0;
        return cart.items.reduce((total, currentValue, currentIndex, arr) => {
            return total + currentValue.quantity
        }, 0)
    }

    return <Link href="/store/cart" className="group -m-2 p-2 flex items-center">
        <ShoppingCartIcon
            className="h-6 md:h-8 text-gray-400 group-hover:text-gray-500"
            aria-hidden="true"
        />
        <span className="ml-2 text-sm md:text-base font-medium text-gray-700 group-hover:text-gray-800">
            {getItemCount(cart)}</span>
        <span className="sr-only">items in cart, view bag</span>
    </Link>
}