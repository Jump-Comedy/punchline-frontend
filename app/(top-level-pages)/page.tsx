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
    title: 'Jump Comedy: Tickets, Campaign & Venue Management, Content Management and more',
    description: 'Jump Comedy is a one-stop shop for comedy-goers, club owners and promoters.'
};

export default async function Page() {
    const productsByRegion = await getProductsByRegion()
    return <>
        <Head>
            <title>Jump Comedy</title>
            <meta property="og:image" content="https://i.imgur.com/VuRvaoH.png"/>
            <meta name="description" content="Jump Comedy is a one-stop shop for comedy-goers, club owners and promoters. "/>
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
