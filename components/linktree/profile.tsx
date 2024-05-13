import Avatar from "./avatar";
import Highlights from "./highlights";
import Name from "./name";
import Tip from "../tip";
import LinkList from "./link-list";
import React from "react";
import { Participant, ParticipantContentBlock } from "../../models/models";
import ParticipantAvatarAndHighlights from "@components/linktree/participant-avatar-and-highlights";

export default function Profile({
  participant,
  participantContentBlocks,
}: {
  participant: Participant;
  participantContentBlocks: ParticipantContentBlock[];
}) {
  return (
    <div className={"flex mx-auto max-w-xl flex-col gap-y-4 items-center py-4"}>
      <ParticipantAvatarAndHighlights
        participantContentBlocks={participantContentBlocks}
        participant={participant}
      />
      <Tip participant={participant} />
      <LinkList
        participantContentBlocks={participantContentBlocks}
        participant={participant}
      />
    </div>
  );
}
