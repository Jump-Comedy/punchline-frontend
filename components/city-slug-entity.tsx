import * as React from "react";
import { City, ProductsByRegion } from "../models/models";
import { EventListWithTabs } from "./event-list-with-tabs";

type CitySlugEntityProps = {
  city: City;
  productsByRegion: ProductsByRegion[];
};

export default function CitySlugEntity({
  city,
  productsByRegion,
}: CitySlugEntityProps) {
  return (
    <>
      <h1 className={"text-4xl"}>{city.name}</h1>
      <div className={"mt-8"}>
        <EventListWithTabs
          id={"city-event-list"}
          name={`${city.name} Event List`}
          productsByRegion={productsByRegion}
        />
      </div>
    </>
  );
}
