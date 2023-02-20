import React from 'react';
import {useStoreUser} from "../hooks/store-user";
import CartButton from "./cart-button";

export default function StoreNav() {
    return <div className="grid grid-cols-3">
            <CartButton/>
        </div>
}