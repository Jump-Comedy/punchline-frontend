import React, { useState } from "react";
import { useToastErrorHandler } from "@hooks/toast-error-handler";
import { Form, Formik } from "formik";
import Editable from "@components/editable";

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

  const save = useToastErrorHandler(async (values: any) => {
    let newValues;
    if (valueType === "integer") {
      newValues = { ...values, value: Number(values.value) };
    } else {
      newValues = { ...values };
    }
    await onSave(newValues);
    setEditing(false);
  }, saveMessage);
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
