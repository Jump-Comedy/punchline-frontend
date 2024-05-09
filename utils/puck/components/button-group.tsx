/* eslint-disable @next/next/no-img-element */
import React from "react";
import { ComponentConfig } from "@measured/puck";

export type ButtonGroupProps = {
  align?: "right" | "left" | "center";
  buttons: { label: string; href: string }[];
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
  },
  defaultProps: {
    buttons: [{ label: "Learn more", href: "#" }],
  },
  render: ({ align, buttons }) => {
    return (
      <div style={{ textAlign: align }}>
        {buttons.map((button, i) => (
          <a
            style={{
              padding: "5px",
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
