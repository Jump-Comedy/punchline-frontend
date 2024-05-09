/* eslint-disable @next/next/no-img-element */
import React from "react";
import { ComponentConfig } from "@measured/puck";

export type ButtonGroupProps = {
  align?: "right" | "left" | "center";
  buttons: { label: string; href: string }[];
  padding: string;
  size: string;
};

export const ButtonGroup: ComponentConfig<ButtonGroupProps> = {
  label: "Button Group",
  fields: {
    buttons: {
      type: "array",
      getItemSummary: (item) => item.label || "Button",
      arrayFields: {
        label: { type: "text" },
        href: { type: "text" },
      },
      defaultItemProps: {
        label: "Button",
        href: "#",
      },
    },
    align: {
      type: "radio",
      options: [
        { label: "left", value: "left" },
        { label: "center", value: "center" },
        { label: "right", value: "right" },
      ],
    },
    padding: { type: "text" },
    size: { type: "text" },
  },
  defaultProps: {
    buttons: [{ label: "Learn more", href: "#" }],
    padding: "4px",
    size: "16px",
  },
  render: ({ align, buttons, padding, size }) => {
    return (
      <div style={{ textAlign: align, padding }}>
        {buttons.map((button, i) => (
          <a
            style={{
              fontSize: `${size}`,
              padding: "7px",
              color: "white",
              background: "blue",
              borderRadius: "10px",
              marginRight: "5px",
            }}
            key={i}
            href={button.href}
          >
            {button.label}
          </a>
        ))}
      </div>
    );
  },
};
