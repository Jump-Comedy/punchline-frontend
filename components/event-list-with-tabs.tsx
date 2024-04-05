"use client";
import React, { useState } from "react";
import { EventDisplayMode, ProductsByRegion } from "../models/models";
import { EventList } from "./event-list";

type EventListWithTabsProps = {
  productsByRegion: ProductsByRegion[];
  id?: string;
  name?: string;
  showEventDisplayOptions?: boolean;
  eventDisplayMode?: EventDisplayMode;
};
export function EventListWithTabs({
  productsByRegion,
  id,
  name,
  eventDisplayMode,
  showEventDisplayOptions,
}: EventListWithTabsProps) {
  const [showUpcoming, setShowUpcoming] = useState(true);

  return (
    <div>
      <div className="tabs tabs-bordered mb-6">
        <a
          href={"#"}
          className={`tab tab-lg tab-bordered ${showUpcoming ? "tab-active" : ""}`}
          onClick={(e) => {
            e.preventDefault();
            setShowUpcoming(true);
          }}
        >
          Upcoming
        </a>
        <a
          href={"#"}
          className={`tab tab-lg tab-bordered ${showUpcoming ? "" : "tab-active"}`}
          onClick={(e) => {
            e.preventDefault();
            setShowUpcoming(false);
          }}
        >
          Past
        </a>
      </div>
      {showUpcoming && (
        <EventList
          showEventDisplayOptions={showEventDisplayOptions}
          eventDisplayMode={eventDisplayMode}
          id={id}
          showPast={false}
          productsByRegion={productsByRegion}
        />
      )}
      {!showUpcoming && (
        <EventList
          showEventDisplayOptions={false}
          eventDisplayMode={EventDisplayMode.LIST}
          name={name}
          showPast={true}
          productsByRegion={productsByRegion}
        />
      )}
    </div>
  );
}
