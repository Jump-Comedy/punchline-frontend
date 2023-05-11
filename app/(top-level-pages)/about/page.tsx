import React from "react";
import Head from "next/head";
import {Metadata} from "next";

export default function Page() {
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

export const metadata: Metadata = {
    title: 'About Us | My Comedy Tickets',
    description: 'About My Comedy Tickets'
};