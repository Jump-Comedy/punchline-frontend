import React from "react";

import { ComponentConfig } from "@measured/puck";
import { amplifyGet } from "@utils/http";
import { EventDisplayMode, Venue } from "@models/models";
import SelectAccountId from "@components/puck/page-builder/components/select-account-id";
import { Message } from "@components/message";
import EventDisplay from "@components/puck/page-builder/data-components/event-display";

export type EventProps = {
  venue?: Venue;
  account?: string;
  source: "account" | "venue";
  show_calendar_option: boolean;
  default_display_view: EventDisplayMode;
};

export const UpcomingEvents: ComponentConfig<EventProps> = {
  label: "Upcoming Events",
  fields: {
    show_calendar_option: {
      type: "radio",
      label: "Show Calendar Option",
      options: [
        { label: "Yes", value: true },
        { label: "No", value: false },
      ],
    },
    default_display_view: {
      type: "radio",
      label: "Default Display View",
      options: [
        { label: "Calendar", value: "calendar" },
        { label: "Images", value: "list" },
      ],
    },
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
    show_calendar_option: false,
    default_display_view: EventDisplayMode.LIST,
  },
  render: ({
    venue,
    account,
    source,
    show_calendar_option,
    default_display_view,
  }: EventProps) => {
    if (source == "venue" && !venue) {
      return error(
        "You have selected Venue as the source, so please select a venue.",
      );
    }
    if (source === "account" && account) {
      return (
        <EventDisplay
          default_display_view={default_display_view}
          show_calendar_option={show_calendar_option}
          account_id={account}
          event_count={10}
        />
      );
    } else if (source === "venue" && venue) {
      return (
        <EventDisplay
          default_display_view={default_display_view}
          show_calendar_option={show_calendar_option}
          slug={venue.slug}
          event_count={10}
        />
      );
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
