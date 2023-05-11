import React from "react";
import Head from "next/head";
import {productsTransformer} from "../../transformers/getProducts";
import {EventList} from "../../components/event-list";
import {Product, ProductsByRegion} from "../../models/models";
import {Region} from "@medusajs/medusa";
import filterProductsByRegion from "../../transformers/filter-products-by-region";
import {get} from "../../utils/fetch";
import {Metadata} from "next";

export const metadata: Metadata = {
    title: 'My Comedy Tickets: Made by Comedians',
    description: 'Comedy tickets at low prices with profits going directly to the performers.'
};

export default async function Page() {
    const productsByRegion = await getProductsByRegion()
    return <>
        <Head>
            <title>My Comedy Tickets: Made by Comedians for Comedy Lovers</title>
            <meta property="og:image" content="https://i.imgur.com/VuRvaoH.png"/>
            <meta name="description" content="Comedy tickets at low prices with profits going directly to the performers. "/>
        </Head>
        <EventList id={"home-page-event-list"} name={"Home Page Event List"} productsByRegion={productsByRegion}/>
    </>
}

async function getProductsByRegion(): Promise<ProductsByRegion[]> {
    const regionsData: {regions: Region[]} = await get('/store/regions')
    if (process.env.NEXT_PUBLIC_CATEGORY_HANDLE) {
        const json = await get(`/seo/slugs/${process.env.NEXT_PUBLIC_CATEGORY_HANDLE}/products`)
        const products: Product[] = productsTransformer({products: json.items})
        return regionsData.regions.map(r => ( {region: r, products: filterProductsByRegion(products, r)} ))
    } else {
        const json = await get(`/seo/events`)
        const products: Product[] = productsTransformer(json)
        return regionsData.regions.map(r => ( {region: r, products: filterProductsByRegion(products, r)} ))
    }
}
