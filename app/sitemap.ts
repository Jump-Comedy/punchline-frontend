import {get} from "../utils/fetch";
import {getAllProductsByRegion} from "../utils/get-products-by-region";
const URL = 'https://www.jumpcomedy.com'

export default async function sitemap() {
    const events = (await getEvents()).map((e: any) => ({
        url: `${URL}/e/${e.handle}`,
        lastModified: e.updated_at,
    }));

    const venues = (await getVenues()).map(v => ({
        url: `${URL}/${v.slug}`,
        lastModified: v.updated_at

    }))

    const productCategories = (await getProductCategories()).map(v => ({
        url: `${URL}/${v.handle}`,
        lastModified: v.updated_at

    }))

    const routes = ["", "/clubs", "/features", "/about", "/comedians"].map((route) => ({
        url: `${URL}${route}`,
        lastModified: new Date().toISOString(),
    }));

    return [...routes, ...events, ...venues, ...productCategories];
}
async function getEvents() {
    return (await getAllProductsByRegion()).flatMap(pr => pr.products)
}

async function getVenues(): Promise<any[]> {
    return await get(`/store/venues/visible`)
}

async function getProductCategories(): Promise<any[]> {
    return (await get(`/store/product-categories`)).product_categories
}
