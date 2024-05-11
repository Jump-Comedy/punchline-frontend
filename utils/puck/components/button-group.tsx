import React from "react";
import { ComponentConfig } from "@measured/puck";
import ColorPicker from "@components/forms/color-picker";

export type ButtonGroupProps = {
  align?: "right" | "left" | "center";
  buttons: {
    label: string;
    href: string;
    backgroundColor: string;
    textColor: string;
  }[];
  padding: string;
  size: string;
};

export const ButtonGroup: ComponentConfig<ButtonGroupProps> = {
  label: "Button Group",
  fields: {
    buttons: {
      label: "Individual Button Config",
      type: "array",
      getItemSummary: (item) => item.label || "Button",
      arrayFields: {
        label: { type: "text" },
        href: { type: "text" },
        backgroundColor: {
          type: "custom",
          label: "Background Color",
          render: ({ name, onChange, value }) => {
            return (
              <div>
                <ColorPicker
                  value={value}
                  label={"Background Color"}
                  onChange={(color: string) => {
                    onChange(color);
                  }}
                />
              </div>
            );
          },
        },
        textColor: {
          type: "custom",
          label: "Text Color",
          render: ({ name, onChange, value }) => {
            return (
              <div>
                <ColorPicker
                  value={value}
                  label={"Text Color"}
                  onChange={(color: string) => {
                    onChange(color);
                  }}
                />
              </div>
            );
          },
        },
      },
      defaultItemProps: {
        label: "Button",
        href: "#",
        backgroundColor: "blue",
        textColor: "white",
      },
    },
    align: {
      label: "Alignment",
      type: "radio",
      options: [
        { label: "left", value: "left" },
        { label: "center", value: "center" },
        { label: "right", value: "right" },
      ],
    },
    padding: { type: "text", label: "Padding" },
    size: { type: "text", label: "Font Size" },
  },
  defaultProps: {
    buttons: [
      {
        label: "Learn more",
        href: "#",
        backgroundColor: "blue",
        textColor: "white",
      },
    ],
    padding: "10px",
    size: "20px",
    align: "center",
  },
  render: ({ align, buttons, padding, size }) => {
    return (
      <div style={{ textAlign: align, padding }}>
        {buttons.map((button, i) => (
          <a
            style={{
              fontSize: size,
              padding: "7px",
              color: `${button.textColor}`,
              background: `${button.backgroundColor}`,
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
