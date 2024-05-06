import Head from "next/head";
import { isParticipant } from "@guards/isParticipant";
import ParticipantSlugEntity from "./participant-slug-entity";
import { isVenue } from "@guards/isVenue";
import VenueSlugEntity from "./venue-slug-entity";
import { isCity } from "@guards/isCity";
import CitySlugEntity from "@components/city-slug-entity";
import { isProductCategory } from "@guards/isProductCategory";
import * as React from "react";
import { Participant, Product, ProductCategory, Venue } from "@models/models";
import ProductCategoryEntity from "./product-category-entity";

export default function SlugEntity({
  products,
  slugEntity,
}: {
  products: Product[];
  slugEntity: ProductCategory | Participant | Venue;
}) {
  return (
    <>
      <Head>
        <title>{slugEntity && slugEntity.name}</title>
      </Head>
      {isParticipant(slugEntity) && (
        <ParticipantSlugEntity participant={slugEntity} />
      )}
      {isVenue(slugEntity) && (
        <VenueSlugEntity products={products} venue={slugEntity} />
      )}
      {isCity(slugEntity) && (
        <CitySlugEntity products={products} city={slugEntity} />
      )}
      {isProductCategory(slugEntity) && (
        <ProductCategoryEntity
          productCategory={slugEntity}
          products={products}
        />
      )}
    </>
  );
}
