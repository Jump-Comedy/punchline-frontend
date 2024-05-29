import React from "react";

import { ComponentConfig } from "@measured/puck";
import AllEventsDisplay from "@components/puck/page-builder/data-components/all-event-display";

export const AllEvents: ComponentConfig = {
  label: "All Events",

  render: () => {
    return (
      <div>
        <AllEventsDisplay />
      </div>
    );
  },
};
