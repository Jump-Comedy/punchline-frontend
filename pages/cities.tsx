import StoreLayout from "../components/layout/store-layout";
import React, {ReactElement} from "react";
import {NextPageWithLayout} from "./_app";
import Head from "next/head";
import {City} from "../models/models";
import {get} from "./[slug]";
import Link from "next/link";
import Image from "next/image";

const Page: NextPageWithLayout<{cities: City[]}> = ({cities}) => {

    return <>
        <Head>
            <title>Cities - My Comedy Tickets</title>
            <meta property="og:image" content="https://i.imgur.com/VuRvaoH.png"/>
            <meta name="description" content="Comedy Cities"/>
        </Head>
        <h1 className={"text-4xl"}>Cities</h1>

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

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return <StoreLayout><div className="bg-white">
        <div className="max-w-2xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:max-w-7xl lg:px-8">{page}</div></div></StoreLayout>
}

export async function getStaticProps() {
    return {
        props: { cities: await get(`/seo/cities`) },
    }
}