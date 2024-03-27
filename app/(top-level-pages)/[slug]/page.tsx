import * as React from "react";
import {get} from "../../../utils/fetch";
import SlugEntity from "../../../components/slug-entity";
import {Metadata} from "next";
import {getProductsByRegion} from "../../../utils/get-products-by-region";

export default async function Page({params}: any) {
    const {productsByRegion, slugEntity} = await getProductsByRegion(params.slug)
    return <SlugEntity productsByRegion={productsByRegion} slugEntity={slugEntity}/>
}

export async function generateMetadata({ params }: any): Promise<Metadata> {
    const slugEntity: {name: string} = await get(`/store/slugs/${params.slug}`);
    return {
        title: slugEntity.name,
        description: slugEntity.name,
        keywords: ["comedy", "shows", slugEntity.name],
        robots: {
            index: true,
            follow: true,
            googleBot: {
                index: true,
                follow: true,
            }
        }
    }
}
