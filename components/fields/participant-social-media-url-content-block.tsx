import GridItem from "@components/grid-item";
import { EditableField } from "@components/forms/editable-field";
import { TextInput } from "@components/forms/text-input";
import React from "react";
import {
  UpdateParticipantSocialMediaUrlContentBlockRequest,
  useUpdateParticipantSocialMediaUrlContentBlockMutation,
} from "@store/adsSlice";
import { useErrorHandler } from "@hooks/error-handler";
type ParticipantSocialMediaUrlContentBlockProps = {
  label: string;
  type: string;
  participant_id: string;
  value?: string;
  onSave: () => void;
};
export default function ParticipantSocialMediaUrlContentBlock({
  type,
  label,
  participant_id,
  value,
  onSave,
}: ParticipantSocialMediaUrlContentBlockProps) {
  const [updateParticipantSocialMediaUrlContentBlock] =
    useUpdateParticipantSocialMediaUrlContentBlockMutation();
  const handleUpdateTypedParticipantContentBlock = useErrorHandler(
    async (values: UpdateParticipantSocialMediaUrlContentBlockRequest) => {
      await updateParticipantSocialMediaUrlContentBlock(values).unwrap();
      onSave();
    },
    { successMessage: "Updated successfully" },
  );
  return (
    <GridItem label={label}>
      <EditableField
        initialValues={{
          participant_id: participant_id,
          value: value,
          type: type,
        }}
        display={<div>{value ? value : "None"}</div>}
        onSave={handleUpdateTypedParticipantContentBlock}
      >
        {(props: any) => (
          <div>
            <TextInput label={label} name={"value"} />
          </div>
        )}
      </EditableField>
    </GridItem>
  );
}
