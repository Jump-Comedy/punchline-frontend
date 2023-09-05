import {Metadata} from "next";
import {productTransformer} from "../transformers/getProduct";
import {get} from "./fetch";

export async function generateProductMetadata(productId: string): Promise<Metadata> {
    const product = productTransformer(await get(`/seo/events/${productId}`))
    const comics = product.variants.flatMap(v => v.variantParticipants.flatMap(vp => vp.participant.name))

    return {
        title: product.title,
        description: product.description,
        openGraph: {
            title: product.title,
            description: product.description as string,
            type: "website",
            url: `${process.env.STORE_URL}/e/${product.handle}`,
            images: [{
                url: product.thumbnail as string,
            }]
        },
        keywords: ["comedy", "shows", product.venueArrangement ? product.venueArrangement.venue.name : 'gift cards'].concat(comics)
    }
}