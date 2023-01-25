import React, {Fragment} from 'react';
import {useStoreUser} from "../hooks/store-user";
import LogoutButton from "./logout-button";
import LoginButton from "./login-button";
import CartButton from "./cart-button";
import {Menu, Transition} from "@headlessui/react";
import AdminUserMenu from "./admin-menu-icon";
import MyOrdersButton from "./my-orders-button";

export default function StoreNav() {
    const {loggedIn} = useStoreUser()
    return <div className="grid grid-cols-4 gap-4">
            <div><CartButton/></div>
        {/* Profile dropdown */}
        <Menu as="div" className="ml-3 relative">
            <div>
                <AdminUserMenu />
            </div>
            <Transition
                as={Fragment}
                enter="transition ease-out duration-100"
                enterFrom="transform opacity-0 scale-95"
                enterTo="transform opacity-100 scale-100"
                leave="transition ease-in duration-75"
                leaveFrom="transform opacity-100 scale-100"
                leaveTo="transform opacity-0 scale-95"
            >
                <Menu.Items className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg py-1 bg-white ring-1 ring-black ring-opacity-5 focus:outline-none">
                    {loggedIn && <div><MyOrdersButton/></div>}
                    {loggedIn && <div><LogoutButton/></div>}
                    {!loggedIn && <div><LoginButton/></div>}
                </Menu.Items>
            </Transition>
        </Menu>
        </div>
}