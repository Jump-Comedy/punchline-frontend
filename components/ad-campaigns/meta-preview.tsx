import React, { useEffect, useState } from "react";

const metaAdFormats = [
  { name: "Mobile", format: "MOBILE_FEED_STANDARD" },
  { name: "Desktop", format: "DESKTOP_FEED_STANDARD" },
  { name: "Instagram", format: "INSTAGRAM_STANDARD" },
];
export function MetaPreview({
  previewLoader,
}: {
  previewLoader: (format: string) => Promise<string>;
}) {
  const [adFormat, setAdFormat] = useState("DESKTOP_FEED_STANDARD");
  const [preview, setPreview] = useState<any>();

  useEffect(() => {
    previewLoader(adFormat).then((r) => setPreview(r));
  }, [adFormat]);

  if (!preview) return <div>Loading...</div>;
  return (
    <div
      className={"flex flex-col gap-2 border b-2 p-2 rounded-xl items-center"}
    >
      <div className={"flex justify-center gap-2"}>
        {metaAdFormats.map((format) => (
          <button
            type={"button"}
            key={format.format}
            className={`btn btn-xs ${adFormat === format.format ? "btn-active" : ""}`}
            onClick={() => setAdFormat(format.format)}
          >
            {format.name}
          </button>
        ))}
      </div>
      <div
        className={"p-2"}
        dangerouslySetInnerHTML={{ __html: preview.data[0].body }}
      />
    </div>
  );
}
