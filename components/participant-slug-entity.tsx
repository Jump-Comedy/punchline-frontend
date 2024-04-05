import * as React from "react";
import { Participant } from "../models/models";
import Profile from "./linktree/profile";
import MiniEventList from "./mini-show-list";

type ParticipantSlugEntityProps = {
  participant: Participant;
};

export default function ParticipantSlugEntity({
  participant,
}: ParticipantSlugEntityProps) {
  return (
    <>
      <Profile
        participant={participant}
        participantContentBlocks={participant.contentBlocks}
      />
      {/* @ts-ignore */}
      <MiniEventList slug={participant.slug} />
    </>
  );
}
