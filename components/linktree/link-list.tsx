import {
  ContentBlock,
  ContentBlockDisplayFormat,
  Participant,
  ParticipantContentBlock,
} from "../../models/models";
import NoImageLink from "./no-image-link";
import SmallLinkWithImage from "./simple-link-with-image";
import BannerLink from "./banner-link";
import React from "react";

function isNoImage(contentBlock: ContentBlock) {
  return (
    contentBlock.title &&
    contentBlock.url &&
    contentBlock.displayFormat === ContentBlockDisplayFormat.NO_IMAGE
  );
}

function isSmallImage(contentBlock: ContentBlock) {
  return (
    contentBlock.title &&
    contentBlock.url &&
    contentBlock.thumbnail &&
    contentBlock.displayFormat === ContentBlockDisplayFormat.SMALL
  );
}

function isBannerImage(contentBlock: ContentBlock) {
  return (
    contentBlock.title &&
    contentBlock.url &&
    contentBlock.thumbnail &&
    contentBlock.displayFormat === ContentBlockDisplayFormat.BANNER
  );
}

type LinkListProps = {
  participantContentBlocks: ParticipantContentBlock[];
  participant: Participant;
};
export default function LinkList({
  participantContentBlocks,
  participant,
}: LinkListProps) {
  return (
    <>
      {participantContentBlocks
        .filter(
          (pcb) =>
            pcb.contentBlock.enabled &&
            pcb.contentBlock.displayFormat !==
              ContentBlockDisplayFormat.HIGHLIGHT,
        )
        .map((pcb) => (
          <div className={"w-full"} key={`mockup-${pcb.id}`}>
            <div className={"flex flex-col items-center w-full"}>
              {isNoImage(pcb.contentBlock) && (
                <NoImageLink contentBlock={pcb.contentBlock} />
              )}
              {isSmallImage(pcb.contentBlock) && (
                <SmallLinkWithImage contentBlock={pcb.contentBlock} />
              )}
              {isBannerImage(pcb.contentBlock) && (
                <BannerLink contentBlock={pcb.contentBlock} />
              )}
            </div>
          </div>
        ))}
    </>
  );
}
