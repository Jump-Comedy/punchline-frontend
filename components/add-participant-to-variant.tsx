import {
  useGetAllParticipantsQuery,
  useInviteParticipantMutation,
  useLazyGetParticipantQuery,
} from "@store/apiSlice";
import { Participant, ProductVariant } from "@models/models";
import * as React from "react";
import { useState } from "react";
import { ActionMeta } from "react-select";
import { DropdownMultipleCombobox } from "@components/participant-picker";
import { TextInput } from "@components/forms/text-input";
import { useErrorHandler } from "@hooks/error-handler";
import structuredClone from "@ungap/structured-clone";
import { useFormikContext } from "formik";

type AddParticipantToVariant = {
  productId: string;
  variant: ProductVariant;
  type: "headliner" | "comic";
  onChange: (participants: Participant[]) => void;
};
export default function AddParticipantToVariant({
  productId,
  variant,
  onChange,
  type,
}: AddParticipantToVariant) {
  const formik = useFormikContext();
  const { data: participants, refetch } = useGetAllParticipantsQuery();
  const [getParticipant] = useLazyGetParticipantQuery();
  const [inviteParticipant] = useInviteParticipantMutation();
  const [updatedParticipants, setUpdatedParticipants] = useState(
    variant
      ? variant.variantParticipants
          .filter((vp) => vp.role === type)
          .map((vp) => vp.participant)
      : [],
  );
  const [showNewParticipantModal, setShowNewParticipantModal] = useState(false);

  const [
    participantWhoseProfileCanBeAddedToDescription,
    setParticipantWhoseProfileCanBeAddedToDescription,
  ] = useState<Participant>();

  async function checkIfParticipantBioIsEligibleToBeAddedToDescription(
    actionMeta: ActionMeta<Participant>,
  ) {
    const MINIMUM_CHARS_IN_BIO = 20;
    if (actionMeta.action === "select-option" && actionMeta.option) {
      const participant = await getParticipant(actionMeta.option.id).unwrap();
      if (participant && participant.profile?.length > MINIMUM_CHARS_IN_BIO) {
        setParticipantWhoseProfileCanBeAddedToDescription(participant);
      }
    }
  }

  const createParticipant = useErrorHandler(
    async (values: any) => {
      const participant = await inviteParticipant({
        participantName: values.participantName,
        participantEmail: values.participantEmail,
      }).unwrap();
      setUpdatedParticipants((participants) => {
        const newParticipants = structuredClone(participants);
        newParticipants.push({
          name: values.participantName,
          id: participant.id,
        } as Participant);
        onChange(newParticipants);
        return newParticipants;
      });
      setShowNewParticipantModal(false);
      refetch();
    },
    { successMessage: "Added comic" },
  );

  if (!participants) return <div>Loading...</div>;
  return (
    <>
      <DropdownMultipleCombobox
        participants={participants}
        onCreateOption={(e) => {
          setShowNewParticipantModal(true);
        }}
        onChange={async (val: any, actionMeta: ActionMeta<Participant>) => {
          // await checkIfParticipantBioIsEligibleToBeAddedToDescription(
          //   actionMeta,
          // );
          setUpdatedParticipants((participants) => {
            return val;
          });
          onChange(val);
        }}
        value={updatedParticipants}
      />

      <div className={`modal ${showNewParticipantModal ? "modal-open" : ""}`}>
        <div className="modal-box">
          <h3 className="font-bold text-lg">Create Comic</h3>
          <div className="py-4">
            <TextInput label="Comic Name" name="participantName" type="text" />
            <TextInput
              label="Comic Email"
              name="participantEmail"
              type="text"
            />
          </div>
          <div className={"pb-3 text-gray-500"}>
            We will email the comic and invite them to setup a profile.
          </div>
          <div className="modal-action">
            <button
              type={"button"}
              className="btn btn-ghost"
              onClick={(e) => setShowNewParticipantModal(false)}
            >
              Cancel
            </button>
            <button
              type={"button"}
              className={"btn btn-primary"}
              onClick={(e) => createParticipant(formik.values)}
            >
              Create
            </button>
          </div>
        </div>
      </div>

      {participantWhoseProfileCanBeAddedToDescription && (
        <div
          className={`modal ${participantWhoseProfileCanBeAddedToDescription ? "modal-open" : ""}`}
        >
          <div className="modal-box">
            <h3 className="font-bold text-lg">
              Add {participantWhoseProfileCanBeAddedToDescription.name}
              &apos;s bio to show description?
            </h3>
            <div className="py-4"></div>
            <div className={"pb-3 text-gray-500"}>
              {participantWhoseProfileCanBeAddedToDescription.profile}
            </div>
            <div className="modal-action">
              <button
                type={"button"}
                className="btn btn-ghost"
                onClick={(e) =>
                  setParticipantWhoseProfileCanBeAddedToDescription(undefined)
                }
              >
                Cancel
              </button>
              <button
                type={"button"}
                className={"btn btn-primary"}
                onClick={(e) => {
                  // props.setFieldValue(
                  //   "description",
                  //   props.values.description +
                  //     "\n\n" +
                  //     participantWhoseProfileCanBeAddedToDescription.profile,
                  // );
                  // setParticipantWhoseProfileCanBeAddedToDescription(undefined);
                }}
              >
                Add to Show Description
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
