import { Message } from "@components/message";
import React from "react";

export default function NoPricesForCountryMessage() {
  return (
    <Message
      message={"This event is expired"}
      title={"Event Expired"}
      type={"warning"}
    />
  );
}
