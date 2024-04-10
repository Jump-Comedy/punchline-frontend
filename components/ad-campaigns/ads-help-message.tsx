import { Message } from "@components/message";
import React from "react";

export default function AdsHelpMessage() {
  return (
    <div className={"mb-2"}>
      <Message
        message={
          "If you need any help, email info@mycomedytickets.com and we will help you get everything setup. " +
          "If needed, we can hold a 10-15 minute Zoom to get you completely setup."
        }
        title={"We are here to help"}
        type={"success"}
      />
    </div>
  );
}
