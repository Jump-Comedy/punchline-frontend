import {Form, Formik} from "formik";
import SingleImageUploadAndDisplay from "./single-image-upload-and-display";
import React from "react";
import {Participant} from "../../models/models";
import {useUpdateParticipantProfilePictureMutation} from "../../store/apiSlice";
import {useToastErrorHandler} from "../../hooks/toast-error-handler";

type UpdateParticipantProfilePictureProps = {
    participant: Participant
    onSuccess?: () => void
}
export default function UpdateParticipantProfilePicture({participant, onSuccess}: UpdateParticipantProfilePictureProps) {
    const [updateParticipantProfilePicture] = useUpdateParticipantProfilePictureMutation()

    const updateProfilePictureHandler = useToastErrorHandler(async (participantId: string, thumbnail: string) => {
        await updateParticipantProfilePicture({participantId, thumbnail}).unwrap()
    }, "Profile picture updated")

    return <Formik initialValues={ {thumbnail: participant.picture} } onSubmit={() => undefined}>{props => <Form>
        <SingleImageUploadAndDisplay
            addImageText={"Upload Profile Picture"}
            updateImageText={"Update Profile Picture"}
            onSuccessfulUpload={async (t: string) => {
                await updateProfilePictureHandler(participant.id, t)
                if (onSuccess) {
                    onSuccess()
                }
            }} display={"circle"} formProps={props}/>
    </Form>}
    </Formik>
}
