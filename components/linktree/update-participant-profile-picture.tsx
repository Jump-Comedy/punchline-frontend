import { Form, Formik } from "formik";
import SingleImageUploadAndDisplay from "./single-image-upload-and-display";
import React, { useCallback } from "react";
import { Participant } from "@models/models";
import { useUpdateParticipantProfilePictureMutation } from "@store/apiSlice";
import { useErrorHandler } from "@hooks/error-handler";

type UpdateParticipantProfilePictureProps = {
  participant: Participant;
  onSuccess?: () => void;
};
export default function UpdateParticipantProfilePicture({
  participant,
  onSuccess,
}: UpdateParticipantProfilePictureProps) {
  const [updateParticipantProfilePicture] =
    useUpdateParticipantProfilePictureMutation();

  const updateProfilePictureHandler = useCallback(
    useErrorHandler(
      async (values: { thumbnail: string }) => {
        await updateParticipantProfilePicture({
          participantId: participant.id,
          thumbnail: values.thumbnail,
        }).unwrap();
      },
      { successMessage: "Profile picture updated" },
    ),
    [participant],
  );

  return (
    <Formik
      enableReinitialize={true}
      initialValues={{ thumbnail: participant.picture }}
      onSubmit={updateProfilePictureHandler}
    >
      {(props) => (
        <Form id={"blah"}>
          <SingleImageUploadAndDisplay
            addImageText={"Upload Profile Picture"}
            updateImageText={"Update Profile Picture"}
            onSuccessfulUpload={async (t: string) => {
              await props.submitForm();
              if (onSuccess) {
                onSuccess();
              }
            }}
            display={"circle"}
            formProps={props}
          />
        </Form>
      )}
    </Formik>
  );
}
