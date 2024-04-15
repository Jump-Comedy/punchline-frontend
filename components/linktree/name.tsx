import React from "react";
import { Participant } from "../../models/models";

export default function Name({ participant }: { participant: Participant }) {
  return <div className={"font-bold text-xl"}>{participant.name}</div>;
}
