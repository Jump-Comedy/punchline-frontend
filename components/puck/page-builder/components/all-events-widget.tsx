import React from "react";

import { ComponentConfig } from "@measured/puck";
import AllEventsWithSearch from "@components/puck/page-builder/data-components/all-event-display";

export const AllEventsWidgetWithSearch: ComponentConfig = {
  label: "All Events w/ Search",

  render: () => {
    return (
      <div>
        <AllEventsWithSearch />
      </div>
    );
  },
};
