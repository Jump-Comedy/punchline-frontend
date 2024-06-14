import React, { useState } from "react";
import { Form, Formik } from "formik";
import Editable from "@components/editable";
import { useErrorHandler } from "@hooks/error-handler";

export function EditableField({
  initialValues,
  display,
  children,
  onSave,
  saveMessage,
  emptyDisplay,
  valueType = "string",
}: {
  initialValues: any;
  saveMessage?: string;
  onSave: (value: any) => Promise<void>;
  display: string | React.ReactNode;
  children: any;
  emptyDisplay?: string;
  valueType?: "string" | "integer";
}) {
  const [editing, setEditing] = useState(false);

  const save = useErrorHandler(
    async (values: any) => {
      let newValues;
      if (valueType === "integer") {
        newValues = { ...values, value: Number(values.value) };
      } else {
        newValues = { ...values };
      }
      await onSave(newValues);
      setEditing(false);
    },
    { successMessage: saveMessage },
  );
  return (
    <>
      <Formik initialValues={initialValues} onSubmit={save}>
        {(props) => (
          <Form>
            <Editable
              editing={editing}
              setEditing={setEditing}
              display={display}
              emptyDisplay={emptyDisplay}
            >
              {children(props)}
            </Editable>
          </Form>
        )}
      </Formik>
    </>
  );
}
