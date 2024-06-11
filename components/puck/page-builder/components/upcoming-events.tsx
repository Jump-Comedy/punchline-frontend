import React from "react";

import { ComponentConfig } from "@measured/puck";
import { amplifyGet } from "@utils/http";
import { Venue } from "@models/models";
import SelectAccountId from "@components/puck/page-builder/components/select-account-id";
import { Message } from "@components/message";
import EventDisplay from "@components/puck/page-builder/data-components/event-display";

export type EventProps = {
  venue?: Venue;
  account?: string;
  source: "account" | "venue";
};

export const UpcomingEvents: ComponentConfig<EventProps> = {
  label: "Upcoming Events",
  fields: {
    source: {
      type: "select",
      label: "Source",
      options: [
        { label: "Account", value: "account" },
        { label: "Venue", value: "venue" },
      ],
    },
    venue: {
      type: "external",
      label: "Venue",
      showSearch: true,
      getItemSummary: (item: Venue) => item.name,
      mapRow: (item: Venue) => ({
        Name: item.name,
        Address: `${item.address} ${item.province} ${item.country}`,
      }),
      fetchList: async ({ query }) => {
        const result = await amplifyGet("/api/venues");
        const venues = result.data as Venue[];
        return !query
          ? venues
          : venues.filter((p) => p.name.toLowerCase().includes(query));
      },
    },
    account: {
      type: "custom",
      render: ({ onChange }) => <SelectAccountId onSelectAccount={onChange} />,
    },
  },
  defaultProps: {
    source: "account",
  },
  render: ({ venue, account, source }: EventProps) => {
    if (source == "venue" && !venue) {
      return error(
        "You have selected Venue as the source, so please select a venue.",
      );
    }
    if (source === "account" && account) {
      return <EventDisplay account_id={account} event_count={10} />;
    } else if (source === "venue" && venue) {
      return <EventDisplay slug={venue.slug} event_count={10} />;
    } else {
      return error("No source found");
    }
  },
};

function error(message: string) {
  return (
    <Message message={message} title={"Invalid Values"} type={"warning"} />
  );
}
