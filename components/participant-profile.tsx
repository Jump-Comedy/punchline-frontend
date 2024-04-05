import { useParticipant } from "../hooks/participant";

import { useParticipantContentBlocks } from "../hooks/participant-content-blocks";
import { ToastContainer } from "react-toastify";
import { useToastErrorHandler } from "../hooks/toast-error-handler";
import React, { useEffect, useState } from "react";
import AddLink from "./linktree/add-link";
import UpdateParticipantSlug from "./linktree/update-participant-slug";
import UpdateParticipantProfilePicture from "./linktree/update-participant-profile-picture";
import { makeSlugUrl } from "../utils/slug";
import QrCode from "./qr-code";
import Link from "next/link";
import Profile from "./linktree/profile";
import UpdateParticipantProfile from "./linktree/update-participant-profile";
import {
  useAddParticipantContentBlockMutation,
  useDeleteParticipantContentBlockMutation,
  useReorderParticipantContentBlockMutation,
  useToggleContentBlockMutation,
  useUpdateContentBlockMutation,
} from "../store/apiSlice";

export type ParticipantContentBlockValues = {
  contentBlockId?: string;
  participantId?: string;
  title?: string;
  text?: string;
  url?: string;
  thumbnail?: string;
  enabled?: boolean;
  displayFormat?: string;
};

export default function ParticipantProfile({
  participantId,
  onParticipantUpdate,
}: {
  participantId: string;
  onParticipantUpdate?: () => void;
}) {
  const { participant, refetch: participantRefetch } =
    useParticipant(participantId);
  const { participantContentBlocks, refetch } =
    useParticipantContentBlocks(participantId);
  const [addParticipantContentBlock] = useAddParticipantContentBlockMutation();
  const [updateContentBlock] = useUpdateContentBlockMutation();
  const [deleteParticipantContentBlock] =
    useDeleteParticipantContentBlockMutation();
  const [toggleContentBlock] = useToggleContentBlockMutation();
  const [reorderParticipantContentBlock] =
    useReorderParticipantContentBlockMutation();

  const [addLinkBlock, setAddLinkBlock] = useState(false);

  useEffect(() => {
    participantRefetch();
    refetch();
  }, [participantId]);

  const onMove = useToastErrorHandler(
    async (participantContentBlockId: string, direction: "up" | "down") => {
      await reorderParticipantContentBlock({
        participantContentBlockId,
        direction,
      }).unwrap();
      refetch();
    },
  );

  const onDelete = useToastErrorHandler(
    async (participantContentBlockId: string) => {
      await deleteParticipantContentBlock(participantContentBlockId).unwrap();
      refetch();
    },
    "Successfully deleted",
  );

  const onToggle = useToastErrorHandler(
    async (participantContentBlockId: string) => {
      await toggleContentBlock(participantContentBlockId).unwrap();
      refetch();
    },
    "Successfully updated",
  );

  const onUpdate = useToastErrorHandler(
    async (values: ParticipantContentBlockValues) => {
      await updateContentBlock({
        ...values,
        id: values.contentBlockId,
      }).unwrap();
      refetch();
    },
    "Successfully updated",
  );

  const onAdd = useToastErrorHandler(
    async (values: ParticipantContentBlockValues) => {
      await addParticipantContentBlock({
        ...values,
        participantId: participant?.id,
      }).unwrap();
      refetch();
      setAddLinkBlock(false);
    },
    "Successfully added",
  );

  if (!participant || !participantContentBlocks) return <div>Loading...</div>;
  return (
    <>
      <div
        className={
          "flex flex-col lg:flex-row w-full place-content-between gap-4"
        }
      >
        <div className={"flex flex-col gap-4 w-full max-w-xl"}>
          <UpdateParticipantProfilePicture
            participant={participant}
            onSuccess={() => participantRefetch()}
          />
          <UpdateParticipantProfile
            participant={participant}
            onSuccess={() => {
              if (onParticipantUpdate) {
                onParticipantUpdate();
              }
              participantRefetch();
            }}
          />
          <div className={"flex gap-x-2 place-content-start   "}>
            <button
              className={"btn btn-primary"}
              onClick={() => setAddLinkBlock(true)}
            >
              + Add Link
            </button>
          </div>

          {addLinkBlock && (
            <AddLink
              openByDefault={true}
              onDelete={() => {
                setAddLinkBlock(false);
              }}
              initialValues={{ enabled: true }}
              onSave={onAdd}
            />
          )}

          {participantContentBlocks.map((pcb, idx) => (
            <div key={pcb.id}>
              <AddLink
                onToggle={() => onToggle(pcb.contentBlock.id)}
                onDelete={() => onDelete(pcb.id)}
                onMoveUp={idx !== 0 ? () => onMove(pcb.id, "up") : undefined}
                onMoveDown={
                  idx !== participantContentBlocks.length - 1
                    ? () => onMove(pcb.id, "down")
                    : undefined
                }
                initialValues={{
                  ...pcb.contentBlock,
                  contentBlockId: pcb.contentBlock.id,
                  participantId: participant.id,
                }}
                onSave={onUpdate}
              />
            </div>
          ))}
        </div>

        <div className={"flex flex-col gap-y-2 items-center"}>
          <div className={"flex gap-x-1"}>
            <QrCode
              downloadLinkText={"Download QR Code"}
              showLinkOnly={true}
              fileNameWithoutExtension={`profile-qrcode`}
              data={makeSlugUrl(participant.slug)}
            />
            <div>
              <Link
                target={"_blank"}
                className={"btn btn-sm"}
                href={makeSlugUrl(participant.slug)}
              >
                Visit Profile
              </Link>
            </div>
          </div>
          <UpdateParticipantSlug
            participant={participant}
            onSuccess={() => participantRefetch()}
          />

          <div className="mockup-phone">
            <div className="camera"></div>
            <div className="display">
              <div className="artboard artboard-demo phone-2 place-content-start pt-6">
                <Profile
                  participant={participant}
                  participantContentBlocks={participantContentBlocks}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <ToastContainer />
    </>
  );
}
