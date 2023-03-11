import Head from "next/head";
import * as React from "react";
import {ReactElement} from "react";
import StoreLayout from "../components/layout/store-layout";
import {ParticipantInfo} from "../components/participant-info"
import {NextPageWithLayout} from "./_app";
import {productsTransformer} from "../transformers/getProducts";
import {EventList} from "../components/event-list";
import {Participant, Product, Store, Venue} from "../models/models";
import {isParticipant} from "../guards/isParticipant";
import {isVenue} from "../guards/isVenue";
import {VenueInfo} from "../components/venue-info";

const Page: NextPageWithLayout<{slugEntity: Store | Participant | Venue, products: Product[]}> = (props) => {

    return <>
        <Head>
            <title>{props.slugEntity && props.slugEntity.name}</title>
        </Head>
        {isParticipant(props.slugEntity) && <div className={"mb-10"}><ParticipantInfo participant={props.slugEntity} /></div>}
        {isVenue(props.slugEntity) && <div className={"mb-10"}><VenueInfo venue={props.slugEntity} /></div>}
        {isParticipant(props.slugEntity) && props.products.length !== 0 && <div className="mb-10">{props.slugEntity.name} is performing at the below shows.</div>}

        <EventList products={props.products}/>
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
        fallback: false, // can also be true or 'blocking'
    }
}

export async function getStaticProps(context: any) {
    let products = await get(`/seo/slugs/${context.params.slug}/products`)
    const slugEntity = await get(`/seo/slugs/${context.params.slug}`);
    products = productsTransformer({products: products.items})
    return {
        props: { products, slugEntity },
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