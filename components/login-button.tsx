import Link from "next/link";
import React from "react";

export default function LoginButton() {
    return <Link href={`${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}/store/auth/google`} className="group -m-2 p-2 flex items-center">
        Login
    </Link>
}