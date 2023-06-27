"use client"
import Link from "next/link";
import {useEffect, useState} from "react";
export default function Login() {
    const [homePage, setHomePage] = useState("")
    useEffect(() => {
        setHomePage(`${window.location.protocol}//${window.location.hostname}`)
    }, [])
    return <>
        <div className="flex w-full">
            <div className="grid h-20 flex-grow card bg-base-300 rounded-box place-items-center">
                <Link className={"underline text-xl sm:text-2xl"} href={`${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}/mct/login/customer?returnTo=${homePage}`}>Customer Login</Link>
            </div>
            <div className="divider divider-horizontal">OR</div>
            <div className="grid h-20 flex-grow card bg-base-300 rounded-box place-items-center">
                <Link className={"underline text-xl sm:text-2xl"} href={`${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}/mct/login/admin`}>Comic/Admin Login</Link>
            </div>
        </div>
    </>
}