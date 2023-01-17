import React from 'react';
import {useStoreUser} from "../hooks/store-user";
import LogoutButton from "./logout-button";
import LoginButton from "./login-button";
import CartButton from "./cart-button";
import Link from "next/link";

export default function StoreNav() {
    const {loggedIn} = useStoreUser()
    return <div className="grid grid-cols-4 gap-4">
            <div><CartButton/></div>
            {loggedIn && <div><Link href={"/store/account/orders"}>My Orders</Link></div>}
            {loggedIn && <div><LogoutButton/></div>}
            {!loggedIn && <div><LoginButton/></div>}
        </div>
}