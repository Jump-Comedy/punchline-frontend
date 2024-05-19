"use client";
import React, { useEffect, useMemo, useState } from "react";

import "react-quill/dist/quill.snow.css";
import { ComponentConfig } from "@measured/puck";
import dynamic from "next/dynamic";

export type RichTextProps = {
  html: string;
  align: "left" | "right" | "center";
  padding: string;
};

function MyQuill({
  onChange,
  defaultValue,
}: {
  defaultValue: string;
  onChange: (value: string) => void;
}) {
  const [value, setValue] = useState(defaultValue);
  const ReactQuill = useMemo(
    () => dynamic(() => import("react-quill"), { ssr: false }),
    [],
  );
  useEffect(() => {
    onChange(value);
  }, [value]);
  return (
    <ReactQuill
      modules={{
        toolbar: [
          ["bold", "italic", "underline", "strike"],
          [{ color: [] }, { background: [] }],
        ],
      }}
      style={{ height: "400px" }}
      theme="snow"
      value={value}
      onChange={setValue}
    />
  );
}
export const RichText: ComponentConfig<RichTextProps> = {
  label: "Rich Text",
  fields: {
    html: {
      type: "custom",
      render: ({ name, onChange, value }) => {
        return (
          <MyQuill
            defaultValue={value}
            onChange={(value) => {
              onChange(value);
            }}
          />
        );
      },
    },
    align: {
      type: "radio",
      options: [
        { label: "Left", value: "left" },
        { label: "Center", value: "center" },
        { label: "Right", value: "right" },
      ],
    },
    padding: { type: "text", label: "Padding" },
  },
  defaultProps: {
    align: "center",
    html: "",
    padding: "12px",
  },

  render: ({ html, align, padding }: any) => {
    return (
      <>
        {html && html.length > 0 && html !== "<p><br></p>" ? (
          <div style={{ padding, textAlign: align }}>
            <div dangerouslySetInnerHTML={{ __html: html }}></div>
          </div>
        ) : (
          <div className={"p-2 text-center w-full border b-1"}>
            Start typing text in the sidebar.
          </div>
        )}
      </>
    );
  },
};
