import { useParticipant } from "@hooks/participant";

import { useParticipantContentBlocks } from "@hooks/participant-content-blocks";
import { useErrorHandler } from "@hooks/error-handler";
import React, { useEffect, useState } from "react";
import AddLink from "./linktree/add-link";
import Profile from "./linktree/profile";
import {
  useAddParticipantContentBlockMutation,
  useDeleteParticipantContentBlockMutation,
  useReorderParticipantContentBlockMutation,
  useToggleContentBlockMutation,
  useUpdateContentBlockMutation,
} from "../store/apiSlice";
import { useUpdateParticipantSettingMutation } from "@store/adsSlice";
import GridItem from "@components/grid-item";
import { EditableField } from "@components/forms/editable-field";
import Image from "next/image";
import SingleImageUploadAndDisplay from "@components/linktree/single-image-upload-and-display";
import { TextInput } from "@components/forms/text-input";
import { FaExternalLinkAlt } from "react-icons/fa";
import CopyUrl from "@components/copy-url";
import GridHeader from "@components/grid-header";
import ParticipantSocialMediaUrlContentBlock from "@components/fields/participant-social-media-url-content-block";
import usePlatformUrl from "@hooks/platform-url";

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
  const [updateParticipantSetting] = useUpdateParticipantSettingMutation();

  const [addParticipantContentBlock] = useAddParticipantContentBlockMutation();
  const [updateContentBlock] = useUpdateContentBlockMutation();
  const [deleteParticipantContentBlock] =
    useDeleteParticipantContentBlockMutation();
  const [toggleContentBlock] = useToggleContentBlockMutation();
  const [reorderParticipantContentBlock] =
    useReorderParticipantContentBlockMutation();
  const { makeUrl } = usePlatformUrl();

  const [addLinkBlock, setAddLinkBlock] = useState(false);

  const handleUpdateParticipantSetting = useErrorHandler(
    async (values) => {
      if (!participant) return;
      await updateParticipantSetting({
        value: values.value,
        name: values.name,
        participant_id: participantId,
      }).unwrap();
      if (onParticipantUpdate) {
        onParticipantUpdate();
      }
      participantRefetch();
    },
    { successMessage: "Updated setting" },
  );
  useEffect(() => {
    participantRefetch();
    refetch();
  }, [participantId]);

  const onMove = useErrorHandler(
    async (participantContentBlockId: string, direction: "up" | "down") => {
      await reorderParticipantContentBlock({
        participantContentBlockId,
        direction,
      }).unwrap();
      refetch();
    },
  );

  const onDelete = useErrorHandler(
    async (participantContentBlockId: string) => {
      await deleteParticipantContentBlock(participantContentBlockId).unwrap();
      refetch();
    },
    { successMessage: "Successfully deleted" },
  );

  const onToggle = useErrorHandler(
    async (participantContentBlockId: string) => {
      await toggleContentBlock(participantContentBlockId).unwrap();
      refetch();
    },
    { successMessage: "Successfully updated" },
  );

  const getUrlByType = (type: string) => {
    return participantContentBlocks!.find((p) => p.contentBlock.type === type)
      ?.contentBlock.url;
  };

  const onUpdate = useErrorHandler(
    async (values: ParticipantContentBlockValues) => {
      await updateContentBlock({
        ...values,
        id: values.contentBlockId,
      }).unwrap();
      refetch();
    },
    { successMessage: "Successfully updated" },
  );

  const onAdd = useErrorHandler(
    async (values: ParticipantContentBlockValues) => {
      await addParticipantContentBlock({
        ...values,
        participantId: participant?.id,
      }).unwrap();
      refetch();
      setAddLinkBlock(false);
    },
    { successMessage: "Successfully added" },
  );

  if (!participant || !participantContentBlocks || !makeUrl)
    return <div>Loading...</div>;
  return (
    <>
      <div
        className={
          "flex flex-col lg:flex-row w-full place-content-between gap-4"
        }
      >
        <div className={"flex flex-col gap-4 w-full max-w-xl"}>
          <p>
            This information on this page shows up on your comic profile page.
            Here you can add social media links, your comic avatar, profile
            information, and configure the URL for your comic profile page.
          </p>
          <p>
            You can add comics to your shows and their info including social
            media links appears on the event page.
          </p>

          <GridHeader title={"Basic Settings"} />
          <GridItem label={"Name"} key={`name-${participant.id}`}>
            <EditableField
              initialValues={{ value: participant.name, name: "name" }}
              display={participant.name}
              onSave={handleUpdateParticipantSetting}
            >
              {(props: any) => <TextInput name={"value"} />}
            </EditableField>
          </GridItem>
          <GridItem label={"Profile Pic"} key={`picture-${participant.id}`}>
            <EditableField
              initialValues={{
                value: participant.picture,
                name: "picture",
              }}
              display={
                <>
                  {participant.picture ? (
                    <div className="w-32 h-auto">
                      <Image
                        alt={"Logo"}
                        src={participant.picture}
                        width={0}
                        height={0}
                        sizes="150vw"
                        style={{ width: "100%", height: "auto" }} // optional
                      />
                    </div>
                  ) : (
                    "Add Profile Pic"
                  )}
                </>
              }
              onSave={handleUpdateParticipantSetting}
            >
              {(props: any) => (
                <SingleImageUploadAndDisplay formProps={props} name={"value"} />
              )}
            </EditableField>
          </GridItem>
          <ParticipantSocialMediaUrlContentBlock
            participant_id={participant.id}
            onSave={() => refetch()}
            type={"instagram"}
            label={"Instagram URL"}
            value={getUrlByType("instagram")}
          />
          <ParticipantSocialMediaUrlContentBlock
            participant_id={participant.id}
            onSave={() => refetch()}
            type={"tiktok"}
            label={"TikTok URL"}
            value={getUrlByType("tiktok")}
          />
          <ParticipantSocialMediaUrlContentBlock
            participant_id={participant.id}
            onSave={() => refetch()}
            type={"youtube"}
            label={"YouTube URL"}
            value={getUrlByType("youtube")}
          />
          <ParticipantSocialMediaUrlContentBlock
            participant_id={participant.id}
            onSave={() => refetch()}
            type={"twitter"}
            label={"Twitter URL"}
            value={getUrlByType("twitter")}
          />
          <ParticipantSocialMediaUrlContentBlock
            participant_id={participant.id}
            onSave={() => refetch()}
            type={"facebook"}
            label={"Facebook URL"}
            value={getUrlByType("facebook")}
          />
          <GridItem label={"Profile"} key={`profile-${participant.id}`}>
            <EditableField
              initialValues={{
                value: participant.profile,
                name: "profile",
              }}
              display={participant.profile}
              onSave={handleUpdateParticipantSetting}
            >
              {(props: any) => <TextInput name={"value"} textarea={true} />}
            </EditableField>
          </GridItem>
          <GridItem
            tooltip={"URL for this person"}
            label={"Jump Profile URL"}
            key={`slug-${participant.id}`}
          >
            <EditableField
              initialValues={{ value: participant.slug, name: "slug" }}
              display={
                <div className={"flex flex-col gap-2"}>
                  <div className={"flex gap-x-2 items-center"}>
                    <div>jumpcomedy.com/p/{participant.slug}</div>
                    <div>
                      <a
                        target="_blank"
                        href={makeUrl(`/p/${participant.slug}`)}
                      >
                        <FaExternalLinkAlt />
                      </a>
                    </div>
                  </div>
                  <div>
                    <CopyUrl path={makeUrl(`/p/${participant.slug}`)}>
                      <div className={"btn btn-xs"}>Copy URL / QR Code</div>
                    </CopyUrl>
                  </div>
                </div>
              }
              onSave={handleUpdateParticipantSetting}
            >
              {(props: any) => (
                <div>
                  <TextInput name={"value"} />
                </div>
              )}
            </EditableField>
          </GridItem>
          <GridHeader title={"Profile Links"} />
          <p>
            Links you add here show up on your{" "}
            <a
              target={"_blank"}
              className={"link"}
              href={`/p/${participant.slug}`}
            >
              profile page
            </a>
            . Shows that you are tagged in are automatically added to your
            profile page.
          </p>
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
          {participantContentBlocks
            .filter((pcb) => !pcb.contentBlock.type)
            .map((pcb, idx) => (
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

        <div className={"hidden md:block gap-y-2 items-center"}>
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
    </>
  );
}
