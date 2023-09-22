"use client"
import {productTransformer} from "../../../transformers/getProduct";
import ProductDetail from "../../../components/product-detail";
import {Metadata} from "next";
import {generateProductMetadata} from "../../../utils/generate-metadata";
import {getProductBySlug, getProductIdBySlug} from "../../../utils/get-products-by-region";


export default async function Page( {params}: any) {
    const product = await getData(params.slug)
    return <ProductDetail product={product}/>
}

async function getData(slug: string) {
    return productTransformer(await getProductBySlug(slug))
}


//export async function generateMetadata({ params }: any): Promise<Metadata> {
//    return await generateProductMetadata(await getProductIdBySlug(params.slug))
//}
