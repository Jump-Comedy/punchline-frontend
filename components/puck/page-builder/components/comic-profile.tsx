import React from "react";

import { ComponentConfig } from "@measured/puck";
import ComicProfileDisplay from "@components/puck/page-builder/data-components/comic-profile-display";
import SelectParticipantSlug from "@components/puck/page-builder/components/select-participant-slug";

export type ComicProfileProps = {
  slug: string;
};

export const ComicProfile: ComponentConfig<ComicProfileProps> = {
  label: "Comic Profile",
  fields: {
    slug: {
      type: "custom",
      render: ({ onChange }) => {
        return <SelectParticipantSlug onSelectSlug={onChange} />;
      },
    },
  },

  render: ({ slug }: ComicProfileProps) => {
    if (!slug)
      return (
        <div className={"p-2 text-center w-full border b-1"}>
          Select a comic from the sidebar
        </div>
      );
    return (
      <div>
        <ComicProfileDisplay slug={slug} />
      </div>
    );
  },
};
