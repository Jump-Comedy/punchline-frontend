import React from "react";

import { ComponentConfig } from "@measured/puck";
import EventDisplay from "@components/puck/page-builder/data-components/event-display";
import SelectAccountId from "@components/puck/page-builder/components/select-account-id";

export type EventProps = {
  event_count: number;
  account_id: string;
};

export const UpcomingEvents: ComponentConfig<EventProps> = {
  label: "Upcoming Events",
  fields: {
    event_count: {
      label: "# of Events",
      type: "number",
    },
    account_id: {
      type: "custom",
      render: ({ onChange }) => <SelectAccountId onSelectAccount={onChange} />,
    },
  },
  defaultProps: {
    event_count: 10,
    account_id: "",
  },

  render: ({ event_count, account_id }: EventProps) => {
    if (!account_id) return <div></div>;
    return (
      <div>
        <EventDisplay account_id={account_id} event_count={9} />
      </div>
    );
  },
};
