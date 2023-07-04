import {productTransformer} from "../../../transformers/getProduct";
import ProductDetail from "../../../components/product-detail";
import {get} from "../../../utils/fetch";
import {Metadata} from "next";
import {generateProductMetadata} from "../../../utils/generate-metadata";


export default async function Page( {params}: any) {
    const product = await getData(params.slug)
    return <ProductDetail product={product}/>
}

async function getData(slug: string) {
    return productTransformer(await get(`/seo/events/slug/${slug}`))
}


export async function generateMetadata({ params }: any): Promise<Metadata> {
    const product = productTransformer(await get(`/seo/events/slug/${params.slug}`))
    return await generateProductMetadata(product.id)
}
