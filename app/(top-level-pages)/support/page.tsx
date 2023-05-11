import React from "react";
import Head from "next/head";
import {Metadata} from "next";

export default function Page() {
    return <>
        <Head>
            <title>MyComedyTickets.com Support</title>
        </Head>
        <div className={"p-10"}>
        <h1 className={"text-3xl"}>Support</h1>

        <p>Contact us at mycomedytickets@gmail.com for any inquiries, including adding your show to mycomedytickets.com</p>
        </div>
        </>
}

export const metadata: Metadata = {
    title: 'Support | My Comedy Tickets',
    description: 'My Comedy Tickets Support'
};