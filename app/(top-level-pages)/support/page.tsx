import React from "react";
import Head from "next/head";
import {Metadata} from "next";
import {PageName} from "../../../components/page-name";

export default function Page() {
    return <>
        <Head>
            <title>MyComedyTickets.com Support</title>
        </Head>
        <PageName title={"Cities"}/>
        <div className={"p-10"}>

        <p>Contact us at mycomedytickets@gmail.com for any inquiries, including adding your show to mycomedytickets.com</p>
        </div>
        </>
}

export const metadata: Metadata = {
    title: 'Support | My Comedy Tickets',
    description: 'My Comedy Tickets Support'
};