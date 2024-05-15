import React from "react";
import { ComponentConfig } from "@measured/puck";
import { DropZone } from "@measured/puck";

export type ColumnsProps = {
  distribution: "start" | "center" | "end" | "between";
  spacing: "none" | "small" | "medium" | "large" | "xl";
  columns: {
    align: "center" | "left" | "right";
  }[];
};

export const FlexColumns: ComponentConfig<ColumnsProps> = {
  label: "Columns",
  fields: {
    distribution: {
      label: "Column Distribution",
      type: "radio",
      options: [
        {
          value: "start",
          label: "Left",
        },
        {
          value: "center",
          label: "Center",
        },
        {
          value: "end",
          label: "Right",
        },
        {
          value: "between",
          label: "Stretch",
        },
      ],
    },
    spacing: {
      label: "Horizontal Spacing",
      type: "radio",
      options: [
        {
          value: "none",
          label: "None",
        },
        {
          value: "small",
          label: "S",
        },
        {
          value: "medium",
          label: "M",
        },
        {
          value: "large",
          label: "L",
        },
        {
          value: "extra-large",
          label: "XL",
        },
      ],
    },
    columns: {
      label: "Columns",
      getItemSummary: (item, index) => `Column #${(index ? index : 0) + 1}`,
      type: "array",
      arrayFields: {
        align: {
          label: "Align",
          type: "radio",
          options: [
            { value: "left", label: "Left" },
            { value: "center", label: "Center" },
            { value: "right", label: "Right" },
          ],
        },
      },
    },
  },
  defaultProps: {
    columns: [{ align: "left" }, { align: "left" }],
    distribution: "start",
    spacing: "medium",
  },
  render: ({ columns, distribution, spacing }) => {
    return (
      <div
        className={`flex flex-col md:flex-row ${spacingToGap(spacing)} ${distributionToFlexType(distribution)}`}
      >
        {columns.map((item, idx) => (
          <div
            key={idx}
            style={{ minWidth: "50px" }}
            className={`text-${item.align}`}
          >
            <DropZone
              style={{ borderStyle: "dotted", borderWidth: "1px" }}
              zone={`column-${idx}`}
            />
          </div>
        ))}
      </div>
    );
  },
};

function spacingToGap(spacing: string): string {
  switch (spacing) {
    case "none":
      return "";
    case "small":
      return "gap-2";
    case "medium":
      return "gap-6";
    case "large":
      return "gap-10";
    case "extra-large":
      return "gap-14";
    default:
      return "gap-2";
  }
}

function distributionToFlexType(distribution: string): string {
  return `justify-${distribution}`;
}
