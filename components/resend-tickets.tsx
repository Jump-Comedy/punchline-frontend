import { useSendCustomerTicketsMutation } from "@store/apiSlice";
import { useErrorHandler } from "@hooks/error-handler";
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

  const sendCustomerTicketsHandler = useErrorHandler(
    async (orderId: string) => {
      setSendingTicketsLoader(orderId);
      await sendCustomerTickets({ order_id: orderId }).unwrap();
      setSendingTicketsLoader("");
    },
    {
      successMessage: "Sent tickets to customer",
      onErrorHandler: () => setSendingTicketsLoader(""),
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
