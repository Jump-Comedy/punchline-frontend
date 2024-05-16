import React from "react";

import { ComponentConfig } from "@measured/puck";
import ComicProfileDisplay from "@components/puck/page-builder/data-components/comic-profile-display";
import SelectParticipantSlug from "@components/puck/page-builder/components/select-participant-slug";
import {
  ContainerOptions,
  spacingStyleProps,
} from "@components/puck/page-builder/formatting/container-options";
import SelectContainerOptions from "@components/puck/page-builder/components/select-container-options";

export type ComicProfileProps = {
  slug: string;
  container_options: ContainerOptions;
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
    container_options: {
      type: "custom",
      render: ({ onChange, field, value }) => {
        return <SelectContainerOptions values={value} onChange={onChange} />;
      },
    },
  },

  render: ({ slug, container_options }: ComicProfileProps) => {
    if (!slug)
      return (
        <div className={"p-2 text-center w-full border b-1"}>
          Select a comic from the sidebar
        </div>
      );
    return (
      <div style={{ ...spacingStyleProps(container_options) }}>
        <ComicProfileDisplay slug={slug} />
      </div>
    );
  },
};
