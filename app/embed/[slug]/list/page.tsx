import {Participant, ProductCategory, ProductsByRegion, Venue} from "../../../../models/models";
import {Region} from "@medusajs/medusa";
import {get} from "../../../../utils/fetch";
import {productsTransformer} from "../../../../transformers/getProducts";
import filterProductsByRegion from "../../../../transformers/filter-products-by-region";
import * as React from "react";
import EmbeddedProductList from "../../../../components/embedded-product-list";

export default async function Page({params}: any) {
    const {productsByRegion} = await getProductsByRegion(params.slug)
    return <EmbeddedProductList productsByRegion={productsByRegion}/>
}

async function getProductsByRegion(slug: string): Promise<{productsByRegion: ProductsByRegion[], slugEntity: ProductCategory | Participant | Venue}> {
    const regionsData: {regions: Region[]} = await get('/store/regions')
    let products = await get(`/seo/slugs/${slug}/products`)
    const slugEntity = await get(`/seo/slugs/${slug}`);
    products = productsTransformer({products: products.items})
    const productsByRegion = regionsData.regions.map(r => ( {region: r, products: filterProductsByRegion(products, r)} ))

    return { productsByRegion, slugEntity }
}