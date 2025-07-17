"use client";
import { PageNameNew } from "@components/page-name-new";
import { Form, Formik, FormikProps } from "formik";
import { SelectInput } from "@components/forms/select-input";
import { TextInput } from "@components/forms/text-input";
import * as React from "react";
import { useState } from "react";
import { CheckboxInput } from "@components/forms/checkbox-input";
import { AdditionalCheckoutField, EventListFilterTypes } from "@models/models";
import { useCheckoutFields } from "@hooks/checkout-fields";
import TableWrapper from "@components/tables/table-wrapper";
import TableColumn from "@components/tables/table-column";
import {
  useCreateAdditionalCheckoutFieldMutation,
  useUpdateAdditionalCheckoutFieldMutation,
  useUpdateIsEnabledForCheckoutFieldMutation,
} from "@store/adsSlice";
import { useErrorHandler } from "@hooks/error-handler";
import { selectAccount } from "@store/account-slice";
import { useSelector } from "react-redux";
import Toggle from "@components/linktree/toggle";
import CheckoutFieldsTabs from "@components/checkout-fields-tabs";
import { useDocumentTitle } from "usehooks-ts";
import useAdminEvents from "@hooks/admin-events";

const CommonFields = ({
  checkoutField,
  props,
}: {
  checkoutField?: AdditionalCheckoutField;
  props: FormikProps<any>;
}) => {
  return (
    <>
      <TextInput name={"name"} label={"Name"} />
      <SelectInput name={"type"} options={["text", "checkbox", "select", "image"]} />
      {props.values.type === "select" && (
        <TextInput
          name={"select_options"}
          label={"Options - Enter one option per line"}
          textarea={true}
        />
      )}
      <TextInput name={"display_order"} label={"Display Order"} />

      <CheckboxInput
        defaultChecked={checkoutField?.validation_schema?.rules?.includes(
          "required",
        )}
        value={"checked"}
        name={"is_required"}
        label={"Is Required?"}
      />
      <CheckboxInput
        defaultChecked={checkoutField?.validation_schema?.rules?.includes(
          "number",
        )}
        value={"1"}
        name={"is_number"}
        label={"Is Number?"}
      />
    </>
  );
};
export default function Page() {
  useDocumentTitle("Checkout Fields");
  const account = useSelector(selectAccount);
  const [showAddModal, setShowAddModal] = useState(false);
  const [checkoutField, setCheckoutField] = useState<AdditionalCheckoutField>();
  const { events: products } = useAdminEvents(
    { filter_type: EventListFilterTypes.SHOW_UPCOMING },
    {
      paginate: false,
    },
  );
  const { checkoutFields, refetch: refreshCheckoutFields } =
    useCheckoutFields();
  const [createAdditionalCheckoutField] =
    useCreateAdditionalCheckoutFieldMutation();
  const [updateAdditionalCheckoutField] =
    useUpdateAdditionalCheckoutFieldMutation();
  const [updateIsEnabledForCheckoutField] =
    useUpdateIsEnabledForCheckoutFieldMutation();

  const handleCreateAdditionalCheckoutField = useErrorHandler(
    async (values) => {
      await createAdditionalCheckoutField({
        ...values,
        select_options: values.select_options
          ? values.select_options?.split("\n")
          : [],
        is_required: values.is_required ? "1" : "0",
        is_number: values.is_number ? "1" : "0",
        account_id: account?.id,
      }).unwrap();
      setShowAddModal(false);
      refreshCheckoutFields();
    },
    { successMessage: "Field created" },
  );

  const handleUpdateAdditionalCheckoutField = useErrorHandler(
    async (values) => {
      await updateAdditionalCheckoutField({
        ...values,
        select_options: values.select_options
          ? values.select_options?.split("\n")
          : [],
        display_order: Number(values.display_order),
        is_required: values.is_required ? "1" : "0",
        is_number: values.is_number ? "1" : "0",
        account_id: account?.id,
      }).unwrap();
      setCheckoutField(undefined);
      refreshCheckoutFields();
    },
    { successMessage: "Field updated" },
  );

  const handleUpdateIsEnabledForCheckoutField = useErrorHandler(
    async (id, is_enabled) => {
      await updateIsEnabledForCheckoutField({
        id,
        is_enabled,
        account_id: account?.id,
      }).unwrap();
      refreshCheckoutFields();
    },
    { successMessage: "Updated successfully" },
  );

  if (!products || !checkoutFields) return <div>Loading...</div>;
  return (
    <div>
      <CheckoutFieldsTabs activeId={"fields"} />
      <PageNameNew title={"Checkout Fields"}>
        <button
          onClick={() => setShowAddModal(true)}
          className={"btn btn-primary btn-sm md:btn-md"}
        >
          Add Field
        </button>
      </PageNameNew>

      <div className={"mb-4"}>
        In addition to name and email which are always asked during checkout, on
        this page you can create fields which the customer will be asked for
        during check out. You can choose to ask for a field every single time,
        or you can ask for it when tickets to a particular event are sold.
      </div>
      <TableWrapper>
        <thead className="bg-gray-50">
          <tr>
            <TableColumn heading={true}>Name</TableColumn>
            <TableColumn heading={true}>When to ask</TableColumn>
            <TableColumn heading={true}>Display Order</TableColumn>
            <TableColumn heading={true}>Validation</TableColumn>
            <TableColumn heading={true}>Enabled</TableColumn>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-200 bg-white">
          {checkoutFields.map((field) => (
            <tr key={field.id}>
              <TableColumn>
                <button
                  className={"link"}
                  onClick={() => setCheckoutField(field)}
                >
                  {field.name}
                </button>
                <div className={"text-xs text-gray-500"}>{field.type}</div>
              </TableColumn>
              <TableColumn>
                {field.account ? "Every Time" : field.product?.title}
              </TableColumn>
              <TableColumn>{field.display_order}</TableColumn>
              <TableColumn>
                {field.validation_schema
                  ? field.validation_schema.rules.join(", ")
                  : "No Validation"}
              </TableColumn>
              <TableColumn>
                <Toggle
                  onClick={() =>
                    handleUpdateIsEnabledForCheckoutField(
                      field.id,
                      !field.is_enabled,
                    )
                  }
                  enabled={field.is_enabled}
                />
              </TableColumn>
            </tr>
          ))}
        </tbody>
      </TableWrapper>

      {showAddModal && (
        <dialog className={`modal ${showAddModal ? "modal-open" : ""}`}>
          <div className={`modal-box w-full md:max-w-lg`}>
            <Formik
              initialValues={{
                name: "",
                product_id: "",
                type: "text",
              }}
              onSubmit={handleCreateAdditionalCheckoutField}
            >
              {(props) => (
                <Form className={"flex flex-col gap-y-4"}>
                  <h3 className="font-bold text-lg">Create Checkout Field</h3>
                  <SelectInput
                    defaultDisplayValue={""}
                    defaultDisplay={"Apply to All Events"}
                    name={"product_id"}
                    label={"Event"}
                    optionValueField={"id"}
                    optionDisplayField={"title"}
                    options={products}
                  />
                  <CommonFields props={props} />
                  <div className="modal-action">
                    <div className={"flex items-end gap-x-2"}>
                      {/* if there is a button in form, it will close the modal */}
                      <button
                        className="btn"
                        type={"button"}
                        onClick={() => setShowAddModal(false)}
                      >
                        Close
                      </button>
                      <button className="btn btn-primary">Save</button>
                    </div>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </dialog>
      )}

      {checkoutField && (
        <dialog className={`modal ${checkoutField ? "modal-open" : ""}`}>
          <div className={`modal-box w-full md:max-w-lg`}>
            <Formik
              initialValues={{
                id: checkoutField.id,
                name: checkoutField.name,
                display_order: checkoutField.display_order,
                select_options: checkoutField.validation_schema?.options
                  ?.map((o) => o.value)
                  .join("\n"),
                type: checkoutField.type ? checkoutField.type : "text",
                is_required:
                  checkoutField.validation_schema?.rules?.includes("required"),
                is_number:
                  checkoutField.validation_schema?.rules?.includes("number"),
              }}
              onSubmit={handleUpdateAdditionalCheckoutField}
            >
              {(props) => (
                <Form className={"flex flex-col gap-y-4"}>
                  <h3 className="font-bold text-lg">Create Checkout Field</h3>
                  <CommonFields checkoutField={checkoutField} props={props} />
                  <div className="modal-action">
                    <div className={"flex items-end gap-x-2"}>
                      {/* if there is a button in form, it will close the modal */}
                      <button
                        className="btn"
                        type={"button"}
                        onClick={() => setCheckoutField(undefined)}
                      >
                        Close
                      </button>
                      <button className="btn btn-primary">Save</button>
                    </div>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </dialog>
      )}
    </div>
  );
}
