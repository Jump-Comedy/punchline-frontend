import React from "react";

import { ComponentConfig } from "@measured/puck";
import ImageUploaderModal from "@components/image-uploader-modal";

export type ImageProps = {
  url: string;
  size: string;
  align: "text-left" | "text-center" | "text-right";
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
          <tr className={"p-2 w-full border bo-1"}>
            <td>Select Image from Sidebar</td>
          </tr>
        )}
      </>
    );
  },
};
