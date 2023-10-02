"use client"
import {useRouter} from "next/navigation";
import Head from "next/head";
import * as React from "react";

export default function Page() {
    const router = useRouter()
    const navigateToAdminLogin = () => {
        router.push(`${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}/mct/login/admin`)
    }
    return <>
        <Head>
            <title>Not Logged In</title>
        </Head>
        <div className="bg-white">
            <div className="max-w-2xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:max-w-7xl lg:px-8">
                <div className="alert shadow-lg">
                    <div>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-info flex-shrink-0 w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        <span>You must be logged in to view the admin section.</span>
                    </div>
                    <div className="flex-none">
                        <button onClick={navigateToAdminLogin} className="btn btn-sm btn-primary">Login</button>
                    </div>
                </div>
            </div>
        </div></>
}