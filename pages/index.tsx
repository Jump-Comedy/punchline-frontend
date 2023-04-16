import StoreLayout from "../components/layout/store-layout";
import React, {ReactElement, useEffect, useState} from "react";
import {NextPageWithLayout} from "./_app";
import Head from "next/head";
import {productsTransformer} from "../transformers/getProducts";
import {EventList} from "../components/event-list";
import {Product} from "../models/models";

const Page: NextPageWithLayout<{products: Product[]}> = (props) => {

    return <>
        <Head>
            <title>My Comedy Tickets: Made by Comedians for Comedy Lovers</title>
            <meta property="og:image" content="https://i.imgur.com/VuRvaoH.png"/>
            <meta name="description" content="Comedy tickets at low prices with profits going directly to the performers. "/>
        </Head>
        <EventList products={props.products}/>
    </>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return <StoreLayout><div className="bg-white">
        <div className="max-w-2xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:max-w-7xl lg:px-8">{page}</div></div></StoreLayout>
}

export async function getStaticProps() {
    let url
    if (process.env.NEXT_PUBLIC_CATEGORY_HANDLE) {
        url = `${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}/seo/slugs/${process.env.NEXT_PUBLIC_CATEGORY_HANDLE}/products`
    } else {
        url = `${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}/seo/events`
    }
    console.log("URL is ", url)
    const res = await fetch(url, {
        credentials: 'include',
        headers: {Authentication: `Bearer ${process.env.NEXT_PUBLIC_PUBLIC_JWT_TOKEN}`}
    })
    const json = await res.json()
    console.log("json is ", json)
    const products: Product[] = productsTransformer(json)
    return {
        props: { products },
    }
}