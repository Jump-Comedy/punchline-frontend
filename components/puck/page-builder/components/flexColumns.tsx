import React from "react";
import { ComponentConfig } from "@measured/puck";
import { DropZone } from "@measured/puck";

export type ColumnsProps = {
  distribution: "auto" | "manual";
  columns: {
    span?: number;
  }[];
};

export const FlexColumns: ComponentConfig<ColumnsProps> = {
  fields: {
    distribution: {
      type: "radio",
      options: [
        {
          value: "auto",
          label: "Auto",
        },
        {
          value: "manual",
          label: "Manual",
        },
      ],
    },
    columns: {
      type: "array",
      arrayFields: {
        span: {
          label: "Span (1-12)",
          type: "number",
          min: 0,
          max: 12,
        },
      },
    },
  },
  defaultProps: {
    distribution: "auto",
    columns: [{}, {}],
  },
  render: ({ columns, distribution }) => {
    return (
      <div className={`grid grid-cols-${columns.length + 1}`}>
        {columns.map((item, idx) => (
          <div key={idx}>
            <DropZone
              style={{ backgroundColor: "red" }}
              zone={`column-${idx}`}
            />
          </div>
        ))}
      </div>
    );
  },
};
