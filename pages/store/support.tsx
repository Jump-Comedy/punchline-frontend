import React, {ReactElement} from "react";
import StoreLayout from "../../components/layout/store-layout";
import {NextPageWithLayout} from "../_app";
import Head from "next/head";

const Page: NextPageWithLayout = () => {
    return <>
        <Head>
            <title>MyComedyTickets.com Support</title>
        </Head>
        <div className={"p-10"}>
        <h1 className={"text-3xl"}>About Us</h1>

        <p>Contact us at mycomedytickets@gmail.com for any inquiries, including adding your show to mycomedytickets.com</p>
        </div>
        </>
}
export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return <StoreLayout><div className="max-w-2xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:max-w-7xl lg:px-8">{page}</div></StoreLayout>
}
