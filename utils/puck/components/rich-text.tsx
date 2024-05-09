import React, { useEffect, useState } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { ComponentConfig } from "@measured/puck";

export type RichTextProps = {
  html: string;
};

function MyQuill({
  onChange,
  defaultValue,
}: {
  defaultValue: string;
  onChange: (value: string) => void;
}) {
  const [value, setValue] = useState(defaultValue);
  useEffect(() => {
    onChange(value);
  }, [value]);
  return (
    <ReactQuill
      modules={{
        toolbar: [["bold", "italic", "underline", "strike"]],
      }}
      style={{ height: "400px" }}
      theme="snow"
      value={value}
      onChange={setValue}
    />
  );
}
export const RichText: ComponentConfig<RichTextProps> = {
  fields: {
    html: {
      type: "custom",
      render: ({ name, onChange, value }) => {
        console.log("name ", name);
        console.log("value ", value);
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
  },

  render: ({ html }: any) => {
    return <div dangerouslySetInnerHTML={{ __html: html }}></div>;
  },
};
