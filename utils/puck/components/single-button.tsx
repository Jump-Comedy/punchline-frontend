import React from "react";
import { ComponentConfig } from "@measured/puck";
import ColorPicker from "@components/forms/color-picker";

export type SingleButtonProps = {
  align: "right" | "left" | "center";
  href: string;
  background_color: string;
  text_color: string;
  label: string;
  padding: string;
  font_size: string;
};

export const SingleButton: ComponentConfig<SingleButtonProps> = {
  label: "Button",
  fields: {
    href: { type: "text", label: "URL" },
    label: { type: "text", label: "Button Text" },
    align: {
      label: "Alignment",
      type: "radio",
      options: [
        { label: "left", value: "left" },
        { label: "center", value: "center" },
        { label: "right", value: "right" },
      ],
    },
    font_size: { type: "text", label: "Font Size" },
    padding: { type: "text", label: "Padding" },
    background_color: {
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
    text_color: {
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
  defaultProps: {
    padding: "10px",
    font_size: "20px",
    align: "center",
    href: "https://www.jumpcomedy.com",
    background_color: "#c2133d",
    label: "Get Tickets!",
    text_color: "#ffffff",
  },
  render: ({
    align,
    padding,
    background_color,
    text_color,
    font_size,
    label,
    href,
  }) => {
    return (
      <div style={{ textAlign: align, padding }}>
        <a
          style={{
            fontSize: font_size,
            padding: "7px",
            color: text_color,
            background: background_color,
            borderRadius: "10px",
          }}
          href={href}
        >
          {label}
        </a>
      </div>
    );
  },
};
