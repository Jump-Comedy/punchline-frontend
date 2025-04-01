import { FormModes } from "../models/models";
import { Form, Formik } from "formik";
import { TextInput } from "./forms/text-input";
import { useGetPermissionsQuery } from "../store/adsSlice";
import { RadioInput } from "./forms/radio-input";

type AccountPrivilegeFormFieldsProps = {
  onSubmit: (a: AccountPrivilegeValues) => void;
  onClose: () => void;
  initialValues: AccountPrivilegeValues;
  submitButtonText: string;
  mode: FormModes;
};

export type AccountPrivilegeValues = {
  id?: string;
  permissionId: string;
  privilegeId?: string; // for update
  accountId?: string; // for add
  email?: string; // for add
};

export default function AccountPrivilegeFormFields(
  props: AccountPrivilegeFormFieldsProps,
) {
  const { data: permissions } = useGetPermissionsQuery();
  if (!permissions) return <></>;
  return (
    <dialog className="modal modal-open">
      <div className="modal-box">
        <Formik initialValues={props.initialValues} onSubmit={props.onSubmit}>
          {(formProps) => (
            <Form>
              <h3 className="font-bold text-lg">
                {props.mode === FormModes.CREATE ? "Add User" : "Edit User"}
              </h3>
              <p className="py-4">
                {props.mode === FormModes.CREATE && (
                  <TextInput name={"email"} label={"Email"} />
                )}
                {props.mode === FormModes.UPDATE && (
                  <div className={"font-bold mb-2"}>
                    {props.initialValues.email}
                  </div>
                )}
                <div className={"flex flex-col gap-y-2"}>
                  {permissions.map((p) => (
                    <div key={p.id} className={"flex flex-col gap-x-2"}>
                      <RadioInput
                        name="permissionId"
                        checked={p.id === formProps.values.permissionId}
                        label={p.name}
                        value={p.id}
                      />
                      <div className={"ml-9 text-gray-500 text-sm"}>
                        {p.description}
                      </div>
                    </div>
                  ))}
                </div>
              </p>
              <div className="modal-action">
                <button
                  className="btn"
                  type={"button"}
                  onClick={() => props.onClose()}
                >
                  Close
                </button>
                <button className="btn btn-primary" type={"submit"}>
                  {props.submitButtonText}
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </dialog>
  );
}
