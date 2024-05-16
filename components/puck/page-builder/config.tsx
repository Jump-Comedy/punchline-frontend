import { Config } from "@measured/puck";
import { UpcomingEvents } from "@components/puck/page-builder/components/upcoming-events";
import React from "react";
import { SubscribeToMailingList } from "@components/puck/page-builder/components/subscribe-to-mailing-list";
import { ComicProfile } from "@components/puck/page-builder/components/comic-profile";
import { FlexColumns } from "@components/puck/page-builder/components/flex-columns";
import { RichText } from "@utils/puck/components/rich-text";
import { NotifyVenue } from "@components/puck/page-builder/components/notify-venue";
import { BrandLogo } from "@components/puck/page-builder/components/brand-logo";
import { VerticalSpace } from "@utils/puck/components/vertical-space";

const config: Config = {
  components: {
    UpcomingEvents,
    SubscribeToMailingList,
    ComicProfile,
    FlexColumns,
    RichText,
    NotifyVenue,
    BrandLogo,
    VerticalSpace,
  },

  root: {
    fields: {},
    render: ({ children }: any) => {
      return (
        <div
          style={{
            padding: "10px",
            margin: "auto",
          }}
        >
          {children}
        </div>
      );
    },
  },
};

export default config;
