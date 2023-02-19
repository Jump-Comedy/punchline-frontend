import React, {ReactElement} from "react";
import StoreLayout from "../../components/layout/store-layout";
import {NextPageWithLayout} from "../_app";
import Head from "next/head";

const Page: NextPageWithLayout = () => {
    return <>
        <Head>
            <title>About MyComedyTickets.com</title>
        </Head>
        <div className={"p-10"}>
        <h1 className={"text-3xl"}>About Us</h1>
        <p className={"mb-4"}>Made by comedians. Get in touch at mycomedytickets@gmail.com to add your show to the site.</p>
            <p className={"mb-2"}>Features include:</p>
    <ul className="list-disc p-4">
        <li>Ticket sales</li>
        <li>Ticket management and scanning</li>
        <li>Fast payouts for comics and promoters</li>
        <li>Venue management for comedy club owners</li>
    </ul>
        </div>

    </>
}
export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return <StoreLayout><div className="max-w-2xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:max-w-7xl lg:px-8">{page}</div></StoreLayout>
}
