import {User} from "@medusajs/medusa";
import {Menu} from "@headlessui/react";

type AdminUserMenuProps = {
    adminUser: User
}

export default function AdminUserMenu({adminUser}: AdminUserMenuProps) {
    let picture = 'https://images.unsplash.com/photo-1586374579358-9d19d632b6df?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=300&q=80'
    const profile = adminUser?.metadata?.profile as any
    if (profile && profile.picture) {
        picture = profile.picture;
    }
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