import React from "react";
import Head from "next/head";
import {Metadata} from "next";
import {PageName} from "../../../components/page-name";
import {FaCalendarAlt} from "react-icons/fa";

export default function Page() {
    return <>
        <Head>
            <title>About MyComedyTickets.com</title>
        </Head>
            <PageName title={"About"}/>
        <div className="lg:pr-14 max-w-xl ">
            <div className="text-base leading-7 text-gray-700 lg:max-w-lg">
                <p>
                    Made by comedians. Get in touch at mycomedytickets@gmail.com to add your show to the site.
                </p>
            </div>
        </div>
    </>
}

export const metadata: Metadata = {
    title: 'About Us | My Comedy Tickets',
    description: 'About My Comedy Tickets'
};