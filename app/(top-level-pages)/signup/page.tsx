import React from "react";
import Link from "next/link";
import Head from "next/head";
import {Metadata} from "next";
import {PageName} from "../../../components/page-name";


export default function Page() {
    return <>
        <Head>
            <title>Sign Up - Comics, Promoters, Club Owners</title>
        </Head>
        <PageName title={"Sign Up"}/>
        <div className="flex flex-wrap gap-4">
        <div className="card w-96 bg-base-100 shadow-xl">
            <div className="card-body">
                <h2 className="card-title">Comics!</h2>
                <p>Have your fans support you by collecting tips and get paid immediately.</p>
                <div className="card-actions justify-end">
                    <Link href={`${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}/mct/signup/comics`} className={"btn btn-primary a-sign-in-link"}>Comic Signup</Link>
                </div>
            </div>
        </div>
        <div className="card w-96 bg-base-100 shadow-xl">
            <div className="card-body">
                <h2 className="card-title">Promoters!</h2>
                <p>Create your store, sell tickets and get paid immediately.</p>
                <div className="card-actions justify-end">
                    <Link href={`${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}/mct/signup/organizer`} className={"btn btn-primary a-sign-in-link"}>Promoter Signup</Link>
                </div>
            </div>
        </div>

        <div className="card w-96 bg-base-100 shadow-xl">
            <div className="card-body">
                <h2 className="card-title">Club Managers!</h2>
                <p>Manage your venue, sell tickets, and get paid immediately.</p>
                <div className="card-actions justify-end">
                    <Link href={`${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}/mct/signup/club-manager`} className={"btn btn-primary a-sign-in-link"}>Club Manager Signup</Link>
                </div>
            </div>
        </div>
        </div>
        <p className={"mt-10"}>
            Have questions? Email mycomedytickets@gmail.com
        </p>
    </>
}

export const metadata: Metadata = {
    title: 'Sign Up | My Comedy Tickets',
    description: 'Sign Up for My Comedy Tickets'
};