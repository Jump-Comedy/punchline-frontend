import React from "react";
import { ComponentConfig } from "@measured/puck";
import { DropZone } from "@measured/puck";
import {
  containerDefaults,
  ContainerOptions,
  spacingStyleProps,
} from "@components/puck/page-builder/formatting/container-options";
import SelectContainerOptions from "@components/puck/page-builder/components/select-container-options";

export type ContainerProps = {
  container_options: ContainerOptions;
};

export const Container: ComponentConfig<ContainerProps> = {
  label: "Container",
  fields: {
    container_options: {
      type: "custom",
      render: ({ onChange, value }) => {
        return <SelectContainerOptions values={value} onChange={onChange} />;
      },
    },
  },
  defaultProps: {
    container_options: containerDefaults,
  },
  render: ({ container_options }) => {
    return (
      <div style={{ ...spacingStyleProps(container_options) }}>
        <DropZone
          style={{
            minHeight: "100px",
            minWidth: "100px",
            borderStyle: "dotted",
            borderWidth: "1px",
          }}
          zone={`contasdfainer}`}
        />
      </div>
    );
  },
};
