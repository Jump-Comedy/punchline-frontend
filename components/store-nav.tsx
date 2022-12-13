import React from 'react';
import {useSelector} from "react-redux";
import {selectCartState} from "../store/cart-slice";
import Link from "next/link";
import {ShoppingCartIcon} from "@heroicons/react/outline";

export default function StoreNav(props: any) {
    const cart = useSelector(selectCartState);
    return <Link href="/store/cart" className="group -m-2 p-2 flex items-center">
        <ShoppingCartIcon
            className="flex-shrink-0 h-6 w-6 text-gray-400 group-hover:text-gray-500"
            aria-hidden="true"
        />
        <span className="ml-2 text-sm font-medium text-gray-700 group-hover:text-gray-800">
            {cart && cart.items && <span>{cart.items.reduce((total, currentValue, currentIndex, arr) => {
                return total + currentValue.quantity
            }, 0)}
            </span>}</span>
        <span className="sr-only">items in cart, view bag</span>
    </Link>
}