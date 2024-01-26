import Head from "next/head";
import {isParticipant} from "../guards/isParticipant";
import ParticipantSlugEntity from "./participant-slug-entity";
import {isVenue} from "../guards/isVenue";
import VenueSlugEntity from "./venue-slug-entity";
import {isCity} from "../guards/isCity";
import CitySlugEntity from "./city-slug-entity";
import {isProductCategory} from "../guards/isProductCategory";
import {EventListWithTabs} from "./event-list-with-tabs";
import * as React from "react";
import {EventDisplayMode, Participant, ProductCategory, ProductsByRegion, Venue} from "../models/models";

export default function SlugEntity( {productsByRegion, slugEntity} : {productsByRegion: ProductsByRegion[], slugEntity: ProductCategory | Participant | Venue}) {
    return <>
        <Head>
            <title>{slugEntity && slugEntity.name}</title>
        </Head>
        {isParticipant(slugEntity) && <ParticipantSlugEntity participant={slugEntity}/>}
        {isVenue(slugEntity) && <VenueSlugEntity productsByRegion={productsByRegion} venue={slugEntity}/>}
        {isCity(slugEntity) && <CitySlugEntity productsByRegion={productsByRegion} city={slugEntity}/>}
        {isProductCategory(slugEntity) && <EventListWithTabs showEventDisplayOptions={true} eventDisplayMode={EventDisplayMode.LIST} id={"category-event-list"} name={`${slugEntity.name} Event List`} productsByRegion={productsByRegion}/>}
    </>
}
