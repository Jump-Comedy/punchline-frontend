import {Menu} from "@headlessui/react";
import {useStoreUser} from "../hooks/store-user";

export default function StoreUserMenu() {
    const {picture} = useStoreUser()
    return <Menu.Button
        className="max-w-xs bg-white flex items-center text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
        <span className="sr-only">Open user menu</span>

        <img
            className="h-8 w-8 rounded-full"
            src={picture}
            alt=""
        />
    </Menu.Button>
}