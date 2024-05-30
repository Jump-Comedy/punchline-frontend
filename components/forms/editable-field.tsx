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
}: {
  initialValues: any;
  saveMessage?: string;
  onSave: (value: any) => Promise<void>;
  display: string | React.ReactNode;
  children: any;
  emptyDisplay?: string;
}) {
  const [editing, setEditing] = useState(false);

  const save = useToastErrorHandler(async (values: any) => {
    await onSave(values);
    setEditing(false);
  }, saveMessage);

  return (
    <>
      <Formik initialValues={initialValues} onSubmit={save}>
        {(props) => (
          <Form>
            <div className={"flex gap-x-2 items-center"}>
              {!editing && (
                <div>
                  <button
                    className={"link"}
                    onClick={() => {
                      setEditing(true);
                    }}
                  >
                    {display}
                    {!display && emptyDisplay && <div>{emptyDisplay}</div>}
                  </button>
                </div>
              )}
              {editing && (
                <>
                  <div>{children(props)}</div>
                  <div>
                    <button
                      type={"button"}
                      onClick={() => setEditing(false)}
                      className={"btn btn-xs"}
                    >
                      Cancel
                    </button>
                  </div>
                  <div>
                    <button className={"btn btn-xs btn-accent"}>Save</button>
                  </div>
                </>
              )}
            </div>
          </Form>
        )}
      </Formik>
    </>
  );
}
