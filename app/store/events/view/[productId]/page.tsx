import React from 'react'
import {productTransformer} from "../../../../../transformers/getProduct";
import ProductDetail from "../../../../../components/product-detail";


export default async function Page( {params}: any) {
    const product = await getData(params.productId)
    return <ProductDetail product={product}/>
}

async function getData(productId: string) {
    const url = `${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}/seo/events/${productId}`;
    const res = await fetch(url, {
        credentials: 'include',
        headers: {Authentication: `Bearer ${process.env.NEXT_PUBLIC_PUBLIC_JWT_TOKEN}`}
    })
    return productTransformer(await res.json())
}