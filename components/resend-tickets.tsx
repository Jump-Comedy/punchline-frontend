import { useSendCustomerTicketsMutation } from "../store/apiSlice";
import { useToastErrorHandler } from "../hooks/toast-error-handler";
import { useState } from "react";
import { FaCircleNotch } from "react-icons/fa";
import * as React from "react";

export default function ResendTickets({
  orderId,
  className,
}: {
  orderId: string;
  className?: string;
}) {
  const [sendCustomerTickets] = useSendCustomerTicketsMutation();
  const [sendingTicketsLoader, setSendingTicketsLoader] = useState("");

  const sendCustomerTicketsHandler = useToastErrorHandler(
    async (orderId: string) => {
      setSendingTicketsLoader(orderId);
      await sendCustomerTickets(orderId).unwrap();
      setSendingTicketsLoader("");
    },
    "Sent tickets to customer",
    (e: any) => {
      setSendingTicketsLoader("");
    },
  );

  return (
    <div className={"flex"}>
      {sendingTicketsLoader === orderId && (
        <FaCircleNotch className={"fa-spin h-4 w-4"} />
      )}
      {sendingTicketsLoader !== orderId && (
        <button
          className={`${className ? className : "link"}`}
          onClick={() => sendCustomerTicketsHandler(orderId)}
        >
          Send Customer Tickets
        </button>
      )}
    </div>
  );
}
