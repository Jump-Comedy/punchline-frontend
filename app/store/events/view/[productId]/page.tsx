import React from 'react'
import {productTransformer} from "../../../../../transformers/getProduct";
import ProductDetail from "../../../../../components/product-detail";
import {get} from "../../../../../utils/fetch";
import {Metadata} from "next";


export default async function Page( {params}: any) {
    const product = await getData(params.productId)
    return <ProductDetail product={product}/>
}

async function getData(productId: string) {
    return productTransformer(await get(`/seo/events/${productId}?new=1`))
}


export async function generateMetadata({ params }: any): Promise<Metadata> {
    const product = productTransformer(await get(`/seo/events/${params.productId}?new=1`))
    const comics = product.variants.flatMap(v => v.variantParticipants.flatMap(vp => vp.participant.name))

    return {
        title: product.title,
        description: product.description,
        openGraph: {
            title: product.title,
            description: product.description as string,
            type: "website",
            url: `${process.env.STORE_URL}/store/events/view/${product.id}`,
            images: [{
                url: product.thumbnail as string,
            }]
        },
        keywords: ["comedy", "shows", product.venueArrangement.venue.name].concat(comics)
    }
}
