import React from "react";
import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import {get} from "../../../utils/fetch";
import {City} from "../../../models/models";
import {Metadata} from "next";
import {PageName} from "../../../components/page-name";

export default async function Page() {
    const cities: City[] = await getData();
    return <>
        <Head>
            <title>Cities - My Comedy Tickets</title>
            <meta property="og:image" content="https://i.imgur.com/VuRvaoH.png"/>
            <meta name="description" content="Comedy Cities"/>
        </Head>
        <PageName title={"Cities"}/>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {cities.map((city) => (

            <Link key={city.id} href={`/${city.slug}`}>
                <div
                    className="opacity-80 relative z-30 w-full inset-x-0 uppercase font-extrabold inset-y-1/2 bg-black p-2 md:p-8 text-white text-xl text-center leading-4">
                    {city.name}
                </div>
                    <Image className="h-auto max-w-full rounded-lg" height={500} width={500}
                         src={`${city.thumbnail ? city.thumbnail : 'https://i.imgur.com/VuRvaoH.png'}`} alt={city.name}/>
            </Link>
        ))}
        </div>
    </>
}

async function getData() {
    return await get(`/seo/cities`)
}

export const metadata: Metadata = {
    title: 'Cities | My Comedy Tickets',
    description: 'Comedy Cities'
};