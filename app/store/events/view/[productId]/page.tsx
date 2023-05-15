import React from 'react'
import {productTransformer} from "../../../../../transformers/getProduct";
import ProductDetail from "../../../../../components/product-detail";
import {get} from "../../../../../utils/fetch";
import {Metadata} from "next";


export default async function Page( {params}: any) {
    const product = await getData(params.productId)
    console.log("rendering product ", product)
    return <ProductDetail product={product}/>
}

async function getData(productId: string) {
    console.log("product id  is ", productId)
    const productWithTransformed = await get(`/seo/events/${productId}`)
    console.log("productWithoutTransformed is ", JSON.stringify(productWithTransformed, null, 2))
    const x = productTransformer(productWithTransformed)
    console.log("transformed is ", JSON.stringify(x, null, 2));
    console.log("x is ", x)
    return x
}


export async function generateMetadata({ params }: any): Promise<Metadata> {
    const product = productTransformer(await get(`/seo/events/${params.productId}`))
    const comics = product.variants.flatMap(v => v.variantParticipants.flatMap(vp => vp.participant.name))
    return {
        title: product.title,
        description: product.description,
        keywords: ["comedy", "shows", product.venueArrangement.venue.name].concat(comics)
    }
}
