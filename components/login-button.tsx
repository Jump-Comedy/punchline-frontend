import Link from "next/link";
import React from "react";
import {Menu} from "@headlessui/react";
import {classNames} from "../models/models";

export default function LoginButton() {
    return <Menu.Item>{({ active }) => (
            <Link
                href={`${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}/store/auth/auth0`}
                className={classNames(
                    active ? 'bg-gray-100' : '',
                    'block px-4 py-2 text-sm text-gray-700'
                )}
            >
                Logout
            </Link>
        )}</Menu.Item>
}