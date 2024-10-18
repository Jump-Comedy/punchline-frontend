import { EditableField } from "@components/forms/editable-field";
import GridItem from "@components/grid-item";
import * as React from "react";
import { TextInput } from "@components/forms/text-input";
import { useUpdateOrderNotesMutation } from "@store/adsSlice";
import { useErrorHandler } from "@hooks/error-handler";

export default function OrderNotes({
  order_id,
  notes,
  onSave,
}: {
  order_id: string;
  notes?: string;
  onSave: () => void;
}) {
  const [updateOrderNote] = useUpdateOrderNotesMutation();
  const handleUpdateOrderNote = useErrorHandler(
    async (values) => {
      await updateOrderNote(values).unwrap();
      onSave();
    },
    { successMessage: "Notes updated" },
  );
  return (
    <GridItem label={"Order Notes"}>
      <EditableField
        initialValues={{ order_id, notes }}
        onSave={handleUpdateOrderNote}
        display={notes}
        emptyDisplay={"No notes"}
      >
        {(props: any) => (
          <TextInput textarea={true} label="Notes" name="notes" type="text" />
        )}
      </EditableField>
    </GridItem>
  );
}
