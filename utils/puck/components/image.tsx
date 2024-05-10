import React from "react";

import { ComponentConfig } from "@measured/puck";
import ImageUploaderModal from "@components/image-uploader-modal";

export type ImageProps = {
  url: string;
  size: string;
  align: "left" | "center" | "right";
};

export const Image: ComponentConfig<ImageProps> = {
  fields: {
    url: {
      type: "custom",
      render: ({ name, onChange, value }) => (
        <ImageUploaderModal
          onImageSelect={(payload: { url: string }) => {
            onChange({ url: payload.url } as any);
          }}
        />
      ),
    },
    size: {
      type: "select",
      options: [
        { label: "S", value: "200px" },
        { label: "M", value: "350px" },
        { label: "L", value: "500px" },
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
  },
  defaultProps: {
    align: "center",
    size: "350px",
    url: "",
  },

  render: ({ url, size, align }: any) => {
    return (
      <>
        {url?.url ? (
          <div style={{ textAlign: align }}>
            <img
              style={{ display: "inline-block", maxWidth: "100%" }}
              width={size}
              src={url.url}
            />
          </div>
        ) : (
          <div className={"p-2 text-center w-full border b-1"}>
            Select Image from Sidebar
          </div>
        )}
      </>
    );
  },
};
