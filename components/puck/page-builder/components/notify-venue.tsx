import React from "react";

import { ComponentConfig } from "@measured/puck";
import { FollowVenueButton } from "@components/follow-venue-button";
import SelectVenueId from "@components/puck/page-builder/components/select-venue-id";

export type NotifyVenueProps = {
  venue_id: string;
};

export const NotifyVenue: ComponentConfig<NotifyVenueProps> = {
  label: "Get Show Alerts for Venue",
  fields: {
    venue_id: {
      type: "custom",
      render: ({ onChange }) => {
        return <SelectVenueId onSelectVenueId={onChange} />;
      },
    },
  },

  render: ({ venue_id }: NotifyVenueProps) => {
    if (!venue_id)
      return (
        <div className={"p-2 text-center w-full border b-1"}>
          Select a venue from the sidebar
        </div>
      );
    return (
      <div>
        <FollowVenueButton venueId={venue_id} />
      </div>
    );
  },
};
