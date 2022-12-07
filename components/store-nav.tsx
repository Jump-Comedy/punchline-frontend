import React from 'react';
import {useSelector} from "react-redux";
import {selectCartState} from "../store/cart-slice";
import Link from "next/link";
import Button from "@mui/material/Button";

export default function StoreNav(props: any) {
    const cart = useSelector(selectCartState);
    return  <><Link href="/store/events/list"><Button color="inherit">Products</Button></Link>
    <Link href="/store/cart"><Button color="inherit">Cart {cart && cart.items && `${cart.items.length} (${cart.total})`}</Button></Link></>


}