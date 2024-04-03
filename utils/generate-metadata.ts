import {Metadata} from "next";
import {productTransformer} from "../transformers/getProduct";
import {getProductById} from "./get-products-by-region";

export async function generateProductMetadata(productId: string): Promise<Metadata> {
    const product = productTransformer(await getProductById(productId))
    const comics = product.variants.flatMap(v => v.variantParticipants.flatMap(vp => vp.participant.name))

    return {
        title: product.title,
        description: product.description,
        alternates: {
            canonical: `https://www.jumpcomedy.com/e/${product.handle}`
        },
        openGraph: {
            title: product.title,
            description: product.description as string,
            type: "website",
            url: `https://www.jumpcomedy.com/e/${product.handle}`,
            images: [{
                url: product.thumbnail as string,
            }]
        },
        keywords: ["comedy", "shows", product.venueArrangement ? product.venueArrangement.venue.name : 'gift cards'].concat(comics),
        robots: {
            index: true,
            follow: true,
            googleBot: {
                index: true,
                follow: true,
            }
        }
    };
}
