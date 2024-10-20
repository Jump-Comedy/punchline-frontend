import * as React from "react";
import { useErrorHandler } from "@hooks/error-handler";
import downloadFile from "../utils/download-file";
import { usePublicDownloadPdfByOrderIdMutation } from "@store/apiSlice";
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

  const downloadTickets = useErrorHandler(
    async (orderId: string) => {
      const blobUrl = await downloadPdfByOrderId({
        order_id: orderId,
      }).unwrap();
      await downloadFile(blobUrl, `comedy-tickets.pdf`, downloadLinkRef);
    },
    { successMessage: "Tickets Downloaded" },
  );
  return (
    <div className={"flex"}>
      <button
        className={`${className ? className : "link"}`}
        onClick={() => downloadTickets(orderId)}
      >
        Download Tickets
      </button>
      <a ref={downloadLinkRef}></a>
    </div>
  );
}
