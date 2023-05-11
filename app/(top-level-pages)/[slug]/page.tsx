import * as React from "react";
import {productsTransformer} from "../../../transformers/getProducts";
import {Participant, ProductCategory, ProductsByRegion, Venue} from "../../../models/models";
import {Region} from "@medusajs/medusa";
import filterProductsByRegion from "../../../transformers/filter-products-by-region";
import {get} from "../../../utils/fetch";
import SlugEntity from "../../../components/slug-entity";
import {Metadata} from "next";

export default async function Page({params}: any) {
    const {productsByRegion, slugEntity} = await getProductsByRegion(params.slug)
    return <SlugEntity productsByRegion={productsByRegion} slugEntity={slugEntity}/>
}

async function getProductsByRegion(slug: string): Promise<{productsByRegion: ProductsByRegion[], slugEntity: ProductCategory | Participant | Venue}> {
    const regionsData: {regions: Region[]} = await get('/store/regions')
    let products = await get(`/seo/slugs/${slug}/products`)
    const slugEntity = await get(`/seo/slugs/${slug}`);
    products = productsTransformer({products: products.items})
    const productsByRegion = regionsData.regions.map(r => ( {region: r, products: filterProductsByRegion(products, r)} ))
    return { productsByRegion, slugEntity }
}

export async function generateMetadata({ params }: any): Promise<Metadata> {
    const slugEntity: {name: string} = await get(`/seo/slugs/${params.slug}`);
    return {
        title: slugEntity.name,
        description: slugEntity.name,
        keywords: ["comedy", "shows", slugEntity.name]
    }
}
