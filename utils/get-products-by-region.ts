import {Participant, ProductCategory, ProductsByRegion, Venue} from "../models/models";
import {Region} from "@medusajs/medusa";
import {get} from "./fetch";
import {productsTransformer} from "../transformers/getProducts";
import filterProductsByRegion from "../transformers/filter-products-by-region";

export async function getProductsByRegion(slug: string): Promise<{ productsByRegion: ProductsByRegion[], slugEntity: ProductCategory | Participant | Venue }> {
    if (!slug || slug === 'null') {
        return { productsByRegion: [], slugEntity: {id: '', name: '', handle: '', created_at: new Date()} }
    }
    const regionsData: { regions: Region[] } = await get('/store/regions')
    let products = await get(`/seo/slugs/${slug}/products`)
    const slugEntity = await get(`/seo/slugs/${slug}`);
    products = productsTransformer({products: products.items})
    const productsByRegion = regionsData.regions.map(r => ({region: r, products: filterProductsByRegion(products, r)}))
    return {productsByRegion, slugEntity}
}

export async function getAllProductsByRegion(): Promise<ProductsByRegion[]> {
    const regionsData: {regions: Region[]} = await get('/store/regions')
    const productsByRegion: ProductsByRegion[] = []
    for (const r of regionsData.regions) {
        const ps = (await get(`/store/products?is_giftcard=false&region_id=${r.id}`))
        productsByRegion.push({
            products: filterProductsByRegion(productsTransformer(ps), r),
            region: r
        })
    }
    return productsByRegion
}