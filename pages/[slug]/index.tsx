import Head from "next/head";
import * as React from "react";
import {ReactElement} from "react";
import StoreLayout from "../../components/layout/store-layout";
import {NextPageWithLayout} from "../_app";
import {productsTransformer} from "../../transformers/getProducts";
import {Participant, ProductCategory, ProductsByRegion, Venue} from "../../models/models";
import {isParticipant} from "../../guards/isParticipant";
import {isVenue} from "../../guards/isVenue";
import ParticipantSlugEntity from "../../components/participant-slug-entity";
import {isProductCategory} from "../../guards/isProductCategory";
import VenueSlugEntity from "../../components/venue-slug-entity";
import {EventListWithTabs} from "../../components/event-list-with-tabs";
import {isCity} from "../../guards/isCity";
import CitySlugEntity from "../../components/city-slug-entity";
import {useRegionalProducts} from "../../hooks/use-regional-products";
import {Region} from "@medusajs/medusa";
import filterProductsByRegion from "../../transformers/filter-products-by-region";

const Page: NextPageWithLayout<{slugEntity: ProductCategory | Participant | Venue, productsByRegion: ProductsByRegion[]}> = (props) => {
    const products = useRegionalProducts(props.productsByRegion)
    return <>
        <Head>
            <title>{props.slugEntity && props.slugEntity.name}</title>
        </Head>
        {isParticipant(props.slugEntity) && <ParticipantSlugEntity products={products} participant={props.slugEntity}/>}
        {isVenue(props.slugEntity) && <VenueSlugEntity products={products} venue={props.slugEntity}/>}
        {isCity(props.slugEntity) && <CitySlugEntity products={products} city={props.slugEntity}/>}
        {isProductCategory(props.slugEntity) && <EventListWithTabs id={"category-event-list"} name={`${props.slugEntity.name} Event List`} products={products}/>}
    </>
}
export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return <StoreLayout><div className="bg-white">
        <div className="max-w-2xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:max-w-7xl lg:px-8">{page}</div></div></StoreLayout>
}

export async function getStaticPaths() {
    const stores = await get(`/seo/slugs`)
    const shape = stores.map( (s: any) => ({params: {slug: s.name}} ))
    return {
        paths: shape,
        fallback: "blocking"
    }
}

export async function getStaticProps(context: any) {
    const regionsData: {regions: Region[]} = await get('/store/regions')
    let products = await get(`/seo/slugs/${context.params.slug}/products`)
    const slugEntity = await get(`/seo/slugs/${context.params.slug}`);
    products = productsTransformer({products: products.items})
    const productsByRegion = regionsData.regions.map(r => ( {region: r, products: filterProductsByRegion(products, r)} ))
    return {
        props: { productsByRegion, slugEntity },
    }
}

export async function get(url: string) {
    const absoluteUrl = `${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}${url}`
    const res =  (await fetch(absoluteUrl, {
        credentials: 'include',
        headers: {Authentication: `Bearer ${process.env.NEXT_PUBLIC_JWT_TOKEN}`}
    }))

    return await res.json()
}