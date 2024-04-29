"use client";
import { AccountSettingsTab } from "@components/account-settings-tab";
import * as React from "react";
import { useState } from "react";
import { PageNameNew } from "@components/page-name-new";
import useAccountAnalyticsElements from "@hooks/account-analytics-elements";
import TableWrapper from "@components/tables/table-wrapper";
import TableColumn from "@components/tables/table-column";
import EmptyListState from "@components/empty-list-state";
import { Form, Formik } from "formik";
import { TextInput } from "@components/forms/text-input";
import {
  useCreateAccountAnalyticsElementMutation,
  useGetAnalyticsElementTypesQuery,
  useUpdateAccountAnalyticsElementMutation,
} from "@store/adsSlice";
import { SelectInput } from "@components/forms/select-input";
import { useErrorHandler } from "@hooks/error-handler";
import { useSelector } from "react-redux";
import { selectAccount } from "@store/account-slice";
import { AnalyticsElement, AnalyticsElementType } from "@models/models";

const NameKeySecretFields = ({
  analyticsElementType,
}: {
  analyticsElementType: AnalyticsElementType;
}) => (
  <>
    <TextInput
      name={"description"}
      label={"Description"}
      placeholder={"For your reference only"}
    />

    {analyticsElementType.name_label && (
      <TextInput name={"name"} label={analyticsElementType.name_label} />
    )}
    {analyticsElementType.key_label && (
      <TextInput name={"key"} label={analyticsElementType.key_label} />
    )}
    {analyticsElementType.secret_label && (
      <TextInput name={"secret"} label={analyticsElementType.secret_label} />
    )}
  </>
);

export default function Page() {
  const { analyticsElements, refetch } = useAccountAnalyticsElements();
  const { data: analyticsElementTypes } = useGetAnalyticsElementTypesQuery();
  const account = useSelector(selectAccount);
  const [showAddModal, setShowAddModal] = useState(false);
  const [analyticsElement, setAnalyticsElement] = useState<AnalyticsElement>();
  const [analyticsElementType, setAnalyticsElementType] =
    useState<AnalyticsElementType>();
  const [createAccountAnalyticsElement] =
    useCreateAccountAnalyticsElementMutation();
  const [updateAccountAnalyticsElement] =
    useUpdateAccountAnalyticsElementMutation();

  const createAccountAnalyticsElementHandler = useErrorHandler(
    async (values: any) => {
      if (!account) return;
      await createAccountAnalyticsElement({
        ...values,
        account_id: account.id,
      }).unwrap();
      setShowAddModal(false);
      setAnalyticsElementType(undefined);
      refetch();
    },
    { successMessage: "Element created" },
  );

  const updateAccountAnalyticsElementHandler = useErrorHandler(
    async (values: any) => {
      if (!account || !analyticsElement) return;

      let payload = {
        ...values,
        id: analyticsElement.id,
        account_id: account.id,
      };
      console.log("pa ", payload);
      await updateAccountAnalyticsElement(payload).unwrap();
      setAnalyticsElement(undefined);
      setAnalyticsElementType(undefined);
      refetch();
    },
    { successMessage: "Element saved" },
  );

  if (!analyticsElements || !analyticsElementTypes)
    return <div>Loading...</div>;
  return (
    <>
      <AccountSettingsTab activeId={"analytics"} />

      <PageNameNew title={"Analytics Settings"}>
        <button
          onClick={() => setShowAddModal(true)}
          className={"btn btn-primary"}
        >
          Add Element
        </button>
      </PageNameNew>

      {analyticsElements.length !== 0 ? (
        <TableWrapper>
          <thead className="bg-gray-50">
            <tr>
              <TableColumn heading={true}>Description</TableColumn>
              <TableColumn heading={true}>Type</TableColumn>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {analyticsElements.map((a) => (
              <tr key={a.id}>
                <TableColumn>
                  <button
                    className={"link"}
                    onClick={() => {
                      setAnalyticsElement(a);
                      setAnalyticsElementType(a.analytics_element_type);
                    }}
                  >
                    {a.description}
                  </button>
                </TableColumn>
                <TableColumn>
                  <button
                    className={"link"}
                    onClick={() => {
                      setAnalyticsElement(a);
                      setAnalyticsElementType(a.analytics_element_type);
                    }}
                  >
                    {a.analytics_element_type.name}
                  </button>
                </TableColumn>
              </tr>
            ))}
          </tbody>
        </TableWrapper>
      ) : (
        <EmptyListState
          list={analyticsElements}
          message={"No elements exist"}
        />
      )}

      {showAddModal && (
        <dialog className={`modal ${showAddModal ? "modal-open" : ""}`}>
          <div className={`modal-box w-full md:max-w-lg`}>
            <Formik
              initialValues={{
                name: "",
                key: "",
                secret: "",
                analytics_element_type_id: "",
              }}
              onSubmit={createAccountAnalyticsElementHandler}
            >
              {(props) => (
                <Form className={"flex flex-col gap-y-4"}>
                  <h3 className="font-bold text-lg">
                    Create Analytics Element
                  </h3>
                  <SelectInput
                    name={"analytics_element_type_id"}
                    defaultDisplayValue={""}
                    defaultDisplay={"Select a Platform"}
                    label={"Type"}
                    optionValueField={"id"}
                    optionDisplayField={"name"}
                    onChange={(e: any) => {
                      props.handleChange(e);
                      setAnalyticsElementType(
                        analyticsElementTypes.find(
                          (a) => a.id === Number(e.target.value),
                        ),
                      );
                    }}
                    options={analyticsElementTypes}
                  />
                  {analyticsElementType && (
                    <>
                      <NameKeySecretFields
                        analyticsElementType={analyticsElementType}
                      />
                      <div className="modal-action">
                        <div className={"flex items-end gap-x-2"}>
                          {/* if there is a button in form, it will close the modal */}
                          <button
                            className="btn"
                            type={"button"}
                            onClick={() => {
                              setShowAddModal(false);
                              setAnalyticsElementType(undefined);
                            }}
                          >
                            Close
                          </button>
                          <button className="btn btn-primary">Save</button>
                        </div>
                      </div>
                    </>
                  )}
                </Form>
              )}
            </Formik>
          </div>
        </dialog>
      )}

      {analyticsElement && (
        <dialog className={"modal modal-open"}>
          <div className={`modal-box w-full md:max-w-lg`}>
            <Formik
              initialValues={analyticsElement}
              onSubmit={updateAccountAnalyticsElementHandler}
            >
              {(props) => (
                <Form className={"flex flex-col gap-y-4"}>
                  <h3 className="font-bold text-lg">
                    Update {analyticsElement.analytics_element_type.name}{" "}
                    Analytics Element
                  </h3>
                  <NameKeySecretFields
                    analyticsElementType={
                      analyticsElement.analytics_element_type
                    }
                  />
                  <div className="modal-action">
                    <div className={"flex items-end gap-x-2"}>
                      {/* if there is a button in form, it will close the modal */}
                      <button
                        className="btn"
                        type={"button"}
                        onClick={() => {
                          setAnalyticsElementType(undefined);
                          setAnalyticsElement(undefined);
                        }}
                      >
                        Cancel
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
    </>
  );
}
