import React, {ReactElement} from "react";
import StoreLayout from "../../components/layout/store-layout";
import {NextPageWithLayout} from "../_app";
import Head from "next/head";

const Page: NextPageWithLayout = () => {
    return <>
        <Head>
            <title>About MyComedyTickets.com</title>
        </Head>
        <h1 className={"text-3xl"}>About Us</h1>
        <p>Made by comedians for for comics and comedy lovers. Get in touch at mycomedytickets@gmail.com to add your show to the site.</p><p>Features include:</p>
    <ul className="list-disc">
        <li>Ticket sales for comedy lovers</li>
        <li>Ticket management and scanning</li>
        <li>Fast payouts for comics and promoters</li>
        <li>Venue management for comedy club owners</li>
    </ul>

    </>
}
export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return <StoreLayout><div className="max-w-2xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:max-w-7xl lg:px-8">{page}</div></StoreLayout>
}
