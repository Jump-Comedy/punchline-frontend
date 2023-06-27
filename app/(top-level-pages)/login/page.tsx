"use client"
import Link from "next/link";
function storePageUrl() {
    return `${window.location.protocol}//${window.location.hostname}`
}
export default function Login() {
    return <>
        <div className="flex w-full">
            <div className="grid h-20 flex-grow card bg-base-300 rounded-box place-items-center">
                <Link className={"underline text-xl sm:text-2xl"} href={`${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}/mct/login/customer?returnTo=${storePageUrl()}`}>Customer Login</Link>
            </div>
            <div className="divider divider-horizontal">OR</div>
            <div className="grid h-20 flex-grow card bg-base-300 rounded-box place-items-center">
                <Link className={"underline text-xl sm:text-2xl"} href={`${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}/mct/login/admin`}>Comic/Admin Login</Link>
            </div>
        </div>
    </>
}