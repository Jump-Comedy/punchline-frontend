import {productTransformer} from "../../../../transformers/getProduct";
import {getProductBySlug, getProductIdBySlug} from "../../../../utils/get-products-by-region";
import {Metadata} from "next";
import {generateProductMetadata} from "../../../../utils/generate-metadata";

export default async function Page({params}: any) {
    const product = await getData(params.slug)
    const comics = product.variants.flatMap(v => v.variantParticipants).map(vp => vp.participant)
    return <div>
        {comics.map(c => <div key={c.id}>
            {c.name}
        </div>)}

    </div>
}


async function getData(slug: string) {
    return productTransformer(await getProductBySlug(slug))
}


export async function generateMetadata({ params }: any): Promise<Metadata> {
    return await generateProductMetadata(await getProductIdBySlug(params.slug))
}
