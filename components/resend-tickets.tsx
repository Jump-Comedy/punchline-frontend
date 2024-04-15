import { useSendCustomerTicketsMutation } from "../store/apiSlice";
import { useToastErrorHandler } from "../hooks/toast-error-handler";
import { useState } from "react";
import { FaCircleNotch } from "react-icons/fa";
import * as React from "react";
import ConfirmPromptButton from "@components/confirm-prompt-button";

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
        <ConfirmPromptButton
          classNames={`${className ? className : "link"}`}
          buttonLabel={"Send Customer Tickets"}
          onConfirm={() => sendCustomerTicketsHandler(orderId)}
        />
      )}
    </div>
  );
}
