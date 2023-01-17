import Link from "next/link";
import React from "react";
import {useLogoutCustomerMutation} from "../store/apiSlice";
import {useRouter} from "next/router";

export default function LogoutButton() {
    const [logoutCustomer] = useLogoutCustomerMutation()
    const router = useRouter()
    const logout = (e: any) => {
        e.preventDefault()
        logoutCustomer().then(() => {
            router.push("/")
        })
    }

    return <Link href="#" className="group -m-2 p-2 flex items-center" onClick={logout}>
        Logout
    </Link>
}