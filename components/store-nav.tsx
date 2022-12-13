import React from 'react';
import {useSelector} from "react-redux";
import {selectCartState} from "../store/cart-slice";
import Link from "next/link";
import Button from "@mui/material/Button";
import {ShoppingBagIcon} from "@heroicons/react/outline";

export default function StoreNav(props: any) {
    const cart = useSelector(selectCartState);
    return                                                     <Link href="/store/cart" className="group -m-2 p-2 flex items-center">
        <ShoppingBagIcon className="flex-shrink-0 h-6 w-6 text-white" aria-hidden="true" />
        <span className="ml-2 text-sm font-medium text-white">{cart && cart.items && <span>{cart.items.length}</span>}</span>
        <span className="sr-only">items in cart, view bag</span>
    </Link>


}