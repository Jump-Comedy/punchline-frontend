import { Participant } from "@models/models";
import { useUpdateParticipantProfileMutation } from "@store/apiSlice";
import React, { useCallback, useState } from "react";
import { useErrorHandler } from "@hooks/error-handler";
import { Form, Formik } from "formik";
import { TextInput } from "@components/forms/text-input";

type UpdateParticipantNameProps = {
  participant: Participant;
  onSuccess?: () => void;
};
export default function UpdateParticipantProfile({
  participant,
  onSuccess,
}: UpdateParticipantNameProps) {
  const [updateParticipantProfile] = useUpdateParticipantProfileMutation();
  const [editing, setEditing] = useState(false);
  const updateProfileNameHandler = useCallback(
    useErrorHandler(
      async (values: { name: string; profile: string }) => {
        await updateParticipantProfile({
          participantId: participant.id,
          ...values,
        }).unwrap();
        setEditing(false);
        if (onSuccess) {
          onSuccess();
        }
      },
      { successMessage: "Profile updated" },
    ),
    [participant],
  );

  return (
    <Formik
      enableReinitialize={true}
      initialValues={{ name: participant.name, profile: participant.profile }}
      onSubmit={updateProfileNameHandler}
    >
      {(props) => (
        <Form id={"updateParticipantNameForm"}>
          <div className={"flex flex-col gap-y-2 bg-gray-200 p-4 rounded-xl"}>
            {!editing && (
              <div className={"flex gap-4 items-center"}>
                <div className={"flex flex-col"}>
                  <div>
                    <button
                      onClick={() => setEditing(true)}
                      className={"link text-xs text-gray-500"}
                    >
                      Edit
                    </button>
                  </div>

                  <div>{participant.name}</div>
                  <div className={"text-xs"}>{participant.profile}</div>
                </div>
              </div>
            )}
            {editing && (
              <div>
                <div className={"flex flex-col gap-2"}>
                  <TextInput name={"name"} />
                  <TextInput
                    placeholder={"Your bio..."}
                    additionalClassNames={"w-full h-24"}
                    textarea
                    name={"profile"}
                  />
                  <div className={"flex gap-2 place-content-end"}>
                    <button
                      type="button"
                      onClick={() => setEditing(false)}
                      className={"text-xs btn btn-sm"}
                    >
                      Cancel
                    </button>
                    <button className={"text-xs btn btn-sm btn-accent"}>
                      Save
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Form>
      )}
    </Formik>
  );
}
