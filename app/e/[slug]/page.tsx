import {productTransformer} from "../../../transformers/getProduct";
import ProductDetail from "../../../components/product-detail";
import {Metadata} from "next";
import {generateProductMetadata} from "../../../utils/generate-metadata";
import {getProductBySlug, getProductIdBySlug} from "../../../utils/get-products-by-region";
import Fallback from "../../../components/fallback";
import {Suspense} from "react";
import dayjs from "dayjs";
import {Product} from "@models/models";

const format = "YYYY-MM-DDTHH:mmZ"
export default async function Page( {params}: any) {
    const product = await getData(params.slug)
    const jsonLd = getJsonLd(product)

    return <>
        {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
        <Suspense fallback={<Fallback/>}><ProductDetail product={product}/></Suspense>
    </>
}


async function getData(slug: string) {
    return productTransformer(await getProductBySlug(slug))
}


export async function generateMetadata({ params }: any): Promise<Metadata> {
    return await generateProductMetadata(await getProductIdBySlug(params.slug))
}

function getJsonLd(product: Product) {
    try {
        if (!product.is_giftcard) {
            const variants = product.activeVariants.length ? product.activeVariants : product.variants
            return {
                "@context": "https://schema.org",
                "@type": "Event",
                "name": product.title,
                "startDate": dayjs(variants[0].startsAtUtc).format(format),
                "endDate": dayjs(variants[0].startsAtUtc).add(2, "h").format(format),
                "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
                "eventStatus": "https://schema.org/EventScheduled",
                "location": {
                    "@type": "Place",
                    "name": product.venueArrangement.venue.name,
                    "address": {
                        "@type": "PostalAddress",
                        "streetAddress": product.venueArrangement.venue.address,
                        "addressLocality": product.venueArrangement.venue.city.name,
                        "postalCode": product.venueArrangement.venue.postalCode,
                        "addressRegion": product.venueArrangement.venue.province,
                        "addressCountry": product.venueArrangement.venue.country
                    }
                },
                "image": [
                    product.thumbnail
                ],
                "description": product.description,
                "offers": {
                    "@type": "Offer",
                    "url": "https://www.example.com/event_offer/12345_201803180430",
                    "price": variants[0].prices[0].amount / 100,
                    "priceCurrency": variants[0].prices[0].currency_code,
                    "availability": "https://schema.org/InStock"
                },
                "organizer": {
                    "@type": "Organization",
                    "name": product.account.name
                }
            }
        }
    } catch (e: any) {
        return null
    }
    return null
}
