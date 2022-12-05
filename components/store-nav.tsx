import React from 'react';
import {useSelector} from "react-redux";
import {selectCartState} from "../store/cart-slice";

export default function StoreNav(props: any) {
    const cart = useSelector(selectCartState);
    return <p>My navigation ({cart && cart.items && cart.items.length}, {cart && cart.total})</p>

}