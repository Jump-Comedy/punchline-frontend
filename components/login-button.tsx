import Link from "next/link";
import React from "react";
import {LoginIcon} from "@heroicons/react/solid";

export default function LoginButton() {
    return <Link href={`${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}/store/auth/auth0`} className="group -m-2 p-2 flex items-center">
        <span className="sr-only">Login</span>
        <LoginIcon className="flex-shrink-0 h-6 w-6 text-gray-400 group-hover:text-gray-500" aria-hidden="true" />
    </Link>
}