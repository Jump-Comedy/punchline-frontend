import {get} from "../utils/fetch";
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

    const routes = ["", "/clubs", "/features", "/about", "/comedians"].map((route) => ({
        url: `${URL}${route}`,
        lastModified: new Date().toISOString(),
    }));

    return [...routes, ...events, ...venues];
}
async function getEvents() {
    const json = await get(`/seo/events`)
    return json["products"]
}

async function getVenues(): Promise<any[]> {
    return await get(`/seo/venues`)
}
