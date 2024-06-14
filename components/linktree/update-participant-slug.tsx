import { Form, Formik } from "formik";
import { makeSlugUrl } from "@utils/slug";
import React, { useState } from "react";
import { Participant } from "@models/models";
import { TextInput } from "../forms/text-input";
import { useUpdateParticipantSlugMutation } from "@store/apiSlice";
import { ToastContainer } from "react-toastify";
import { useErrorHandler } from "@hooks/error-handler";

type UpdateProfileUrlProps = {
  participant: Participant;
  onSuccess?: () => void;
};
export default function UpdateParticipantSlug({
  participant,
  onSuccess,
}: UpdateProfileUrlProps) {
  const [editing, setEditing] = useState(false);
  const [updateParticipantSlug] = useUpdateParticipantSlugMutation();
  const onSave = useErrorHandler(
    async (values) => {
      await updateParticipantSlug({
        slug: values.slug,
        participantId: participant.id,
      }).unwrap();
      setEditing(false);
      if (onSuccess) {
        onSuccess();
      }
    },
    { successMessage: "URL updated" },
  );

  return (
    <>
      <Formik
        enableReinitialize={true}
        initialValues={{ slug: participant.slug }}
        onSubmit={onSave}
      >
        {(props) => (
          <Form>
            {!editing && (
              <div className={"flex join items-center"}>
                <div className={"join-item bg-gray-200 p-3"}>
                  {makeSlugUrl(`x/${participant.slug}`)}
                </div>
                <button
                  type={"button"}
                  onClick={() => setEditing(true)}
                  className={"join-item btn"}
                >
                  Edit
                </button>
              </div>
            )}
            {editing && (
              <div className={"flex join items-center"}>
                <div className={"join-item bg-gray-200 p-3 text-sm rounded"}>
                  https://jumpcomedy.com/x/
                </div>
                <TextInput
                  additionalClassNames={"text-sm join-item"}
                  name={"slug"}
                />
                <button className={"join-item btn"}>Save</button>
              </div>
            )}
          </Form>
        )}
      </Formik>
      <ToastContainer />
    </>
  );
}
