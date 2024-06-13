import React, { useState } from "react";
import { useToastErrorHandler } from "@hooks/toast-error-handler";
import { Form, Formik } from "formik";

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
            <div className={"flex flex-col md:flex-row gap-x-2 items-center"}>
              {!editing && (
                <div className={"flex gap-x-2"}>
                  <div>
                    {display}
                    {!display && emptyDisplay && <div>{emptyDisplay}</div>}
                  </div>
                  <button
                    className={"link text-sm"}
                    onClick={() => {
                      setEditing(true);
                    }}
                  >
                    Edit
                  </button>
                </div>
              )}
              {editing && (
                <div className={"flex flex-col md:flex-row gap-2"}>
                  <div>{children(props)}</div>
                  <div
                    className={
                      "flex flex-row gap-2 items-center justify-center"
                    }
                  >
                    <button
                      type={"button"}
                      onClick={() => setEditing(false)}
                      className={"btn btn-xs"}
                    >
                      Cancel
                    </button>
                    <button className={"btn btn-xs btn-accent"}>Save</button>
                  </div>
                </div>
              )}
            </div>
          </Form>
        )}
      </Formik>
    </>
  );
}
