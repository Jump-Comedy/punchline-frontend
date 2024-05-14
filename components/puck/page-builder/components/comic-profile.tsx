import React from "react";

import { ComponentConfig } from "@measured/puck";
import ComicProfileDisplay from "@components/puck/page-builder/data-components/comic-profile-display";
import SelectParticipantSlug from "@components/puck/page-builder/components/select-participant-slug";
import {
  SpacingProps,
  spacingStyleProps,
} from "@components/puck/page-builder/formatting/spacing";
import SelectSpacing from "@components/puck/page-builder/components/select-spacing";

export type ComicProfileProps = {
  slug: string;
  spacing: SpacingProps;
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
    spacing: {
      type: "custom",
      render: ({ onChange, field, value }) => {
        return <SelectSpacing values={value} onChange={onChange} />;
      },
    },
  },

  render: ({ slug, spacing }: ComicProfileProps) => {
    if (!slug)
      return (
        <div className={"p-2 text-center w-full border b-1"}>
          Select a comic from the sidebar
        </div>
      );
    return (
      <div style={{ ...spacingStyleProps(spacing) }}>
        <ComicProfileDisplay slug={slug} />
      </div>
    );
  },
};
