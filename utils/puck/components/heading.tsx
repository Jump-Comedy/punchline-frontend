import React from "react";

import { ComponentConfig } from "@measured/puck";

export type HeadingProps = {
  align: "left" | "right" | "center";
  text: string;
  size: string;
  padding: string;
};

const sizeOptions = [
  { value: "44px", label: "XXXL" },
  { value: "38px", label: "XXL" },
  { value: "32px", label: "XL" },
  { value: "28px", label: "L" },
  { value: "24px", label: "M" },
];

export const Heading: ComponentConfig<HeadingProps> = {
  fields: {
    text: { type: "text" },
    padding: { type: "text" },
    size: {
      type: "select",
      options: sizeOptions,
    },
    align: {
      type: "radio",
      options: [
        { label: "Left", value: "left" },
        { label: "Center", value: "center" },
        { label: "Right", value: "right" },
      ],
    },
  },
  defaultProps: {
    align: "center",
    text: "Heading",
    size: "32px",
    padding: "4px",
  },
  render: ({ align, text, size, padding }) => {
    return (
      <div
        style={{
          fontWeight: "bold",
          textAlign: align,
          padding,
          fontSize: size,
        }}
      >
        {text}
      </div>
    );
  },
};
