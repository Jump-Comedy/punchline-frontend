import * as React from "react";
import {get} from "../../../utils/fetch";
import SlugEntity from "../../../components/slug-entity";
import {Metadata} from "next";
import {getProductsByRegion} from "../../../utils/get-products-by-region";
import {Participant, ProductCategory, Venue} from "../../../models/models";

export default async function Page({params}: any) {
    const {productsByRegion, slugEntity} = await getProductsByRegion(params.slug)
    return <SlugEntity productsByRegion={productsByRegion} slugEntity={slugEntity}/>
}

function getDescription(obj: any): string {
    if ('description' in obj && (obj as ProductCategory).description) {
        return obj.description
    } else if ('profile' in obj && (obj as Participant).profile) {
        return obj.profile
    }
    return obj.name

}
export async function generateMetadata({ params }: any): Promise<Metadata> {
    const slugEntity: {name: string} = await get(`/store/slugs/${params.slug}`);
    return {
        title: slugEntity.name,
        description: getDescription(slugEntity),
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
