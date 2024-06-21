import * as React from "react";
import { useEffect, useRef } from "react";
import { useErrorHandler } from "@hooks/error-handler";

const QRCode = require("qrcode");

export default function QrCode({
  buttonClassNames,
  data,
  fileNameWithoutExtension,
  showLinkOnly,
  downloadLinkText,
  children,
  message,
  onDownload,
}: {
  buttonClassNames?: string;
  data: string;
  fileNameWithoutExtension: string;
  showLinkOnly?: boolean;
  downloadLinkText?: string | React.ReactNode;
  children?: React.ReactNode;
  message?: string;
  onDownload?: () => void;
}) {
  const qrcodeRef = useRef<any>(null);
  const downloadLinkRef = useRef<any>(null);

  useEffect(() => {
    if (!qrcodeRef) return;
    QRCode.toCanvas(
      qrcodeRef.current,
      data,
      { width: 400 },
      function (error: any) {
        if (error) console.error(error);
      },
    );
  }, [data, fileNameWithoutExtension]);

  const download = useErrorHandler(
    async (e: any) => {
      e.preventDefault();
      const link = downloadLinkRef.current;
      link.setAttribute("download", `${fileNameWithoutExtension}.png`);
      link.setAttribute(
        "href",
        qrcodeRef.current
          .toDataURL("image/png")
          .replace("image/png", "image/octet-stream"),
      );
      link.click();
      if (onDownload) {
        onDownload();
      }
    },
    { successMessage: message },
  );

  return (
    <div className={"grid grid-cols-1 content-center"}>
      <div className={"text-center m-auto"}>
        <canvas
          ref={qrcodeRef}
          width={400}
          height={400}
          className={`${showLinkOnly ? "hidden" : ""}`}
        />
      </div>
      <div className={"text-gray-500 m-auto"}>
        {!children && (
          <button
            className={`${buttonClassNames ? buttonClassNames : "btn btn-sm"}`}
            onClick={download}
          >
            {downloadLinkText
              ? downloadLinkText
              : "Download QR Code for Your Page"}
          </button>
        )}
        {children && <button onClick={download}>{children}</button>}
        <a ref={downloadLinkRef}></a>
      </div>
    </div>
  );
}
