import * as React from "react";
import { useToastErrorHandler } from "../hooks/toast-error-handler";
import downloadFile from "../utils/download-file";
import { usePublicDownloadPdfByOrderIdMutation } from "../store/apiSlice";
import { useRef } from "react";

export default function DownloadTickets({
  orderId,
  className,
}: {
  orderId: string;
  className?: string;
}) {
  const [downloadPdfByOrderId] = usePublicDownloadPdfByOrderIdMutation();
  const downloadLinkRef = useRef<any>(null);

  const downloadTickets = useToastErrorHandler(async (orderId: string) => {
    const blobUrl = await downloadPdfByOrderId(orderId).unwrap();
    await downloadFile(blobUrl, `comedy-tickets.pdf`, downloadLinkRef);
  }, "Tickets Downloaded");
  return (
    <>
      <button
        className={`${className ? className : "link"}`}
        onClick={() => downloadTickets(orderId)}
      >
        Download Tickets
      </button>
      <a ref={downloadLinkRef}></a>
    </>
  );
}
