"use client"
import {useAdminUser} from "../../hooks/admin-user";

export default function BarebonesLayout({children}: any) {
    const {loggedIn} = useAdminUser()
    return <div className={"p-4"}>{loggedIn && <>{children}</>}</div>
}