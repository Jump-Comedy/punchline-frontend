import Link from "next/link";

import React from "react";

export default function LoginButton() {
    return <Link href={`${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}/mct/login/customer`}
                className="block px-4 py-2 text-sm md:text-base text-gray-700 a-customer-sign-in-link">Login</Link>
}