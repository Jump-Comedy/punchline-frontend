import StoreLayout from "../components/layout/store-layout";
import React, {ReactElement} from "react";
import {NextPageWithLayout} from "./_app";
import Head from "next/head";
import {City} from "../models/models";
import {get} from "./[slug]";
import Link from "next/link";

const Page: NextPageWithLayout<{cities: City[]}> = ({cities}) => {

    return <>
        <Head>
            <title>Clubs - My Comedy Tickets</title>
            <meta property="og:image" content="https://i.imgur.com/VuRvaoH.png"/>
            <meta name="description" content="Clubs hosting their shows on My Comedy Tickets"/>
        </Head>
        <div className={"flex flex-wrap gap-8"}>
        {cities.map((city) => (
            <Link key={city.id} href={`/${city.slug}`}><div className={"p-28 bg-base-300 text-black text-4xl rounded-box"}>
                {city.name}
            </div></Link>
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