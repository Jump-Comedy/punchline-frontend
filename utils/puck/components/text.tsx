import React from "react";
import { ComponentConfig } from "@measured/puck";

export type TextProps = {
  text: string;
  size: string;
  align: "left" | "right" | "center";
  color: string;
  padding: string;
};

export const Text: ComponentConfig<TextProps> = {
  fields: {
    text: { type: "textarea" },
    size: {
      type: "select",
      options: [
        { label: "S", value: "12px" },
        { label: "M", value: "14px" },
        { label: "L", value: "18px" },
        { label: "XL", value: "24px" },
      ],
    },
    align: {
      type: "radio",
      options: [
        { label: "Left", value: "left" },
        { label: "Center", value: "center" },
        { label: "Right", value: "right" },
      ],
    },
    color: {
      type: "radio",
      options: [
        { label: "Default", value: "black" },
        { label: "Muted", value: "#bbb" },
      ],
    },
    padding: { type: "text" },
  },
  defaultProps: {
    align: "center",
    text: "Some text here",
    padding: "14px",
    size: "14px",
    color: "black",
  },
  render: ({ align, color, text, size, padding }) => {
    return (
      <div style={{ textAlign: align, padding, fontSize: size, color }}>
        {text}
      </div>
    );
  },
};
