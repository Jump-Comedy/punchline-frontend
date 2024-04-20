"use client";
import { AccountSettingsTab } from "@components/account-settings-tab";
import * as React from "react";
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
import { useState } from "react";
import { useErrorHandler } from "@hooks/error-handler";
import { useSelector } from "react-redux";
import { selectAccount } from "@store/account-slice";
import { AnalyticsElement } from "@models/models";

export default function Page() {
  const { analyticsElements, refetch } = useAccountAnalyticsElements();
  const { data: analyticsElementTypes } = useGetAnalyticsElementTypesQuery();
  const account = useSelector(selectAccount);
  const [showAddModal, setShowAddModal] = useState(false);
  const [analyticsElement, setAnalyticsElement] = useState<AnalyticsElement>();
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
              <TableColumn heading={true}>Name</TableColumn>
              <TableColumn heading={true}>Type</TableColumn>
              <TableColumn heading={true}>Key</TableColumn>
              <TableColumn heading={true}>Secret</TableColumn>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {analyticsElements.map((a) => (
              <tr key={a.id}>
                <TableColumn>
                  <button
                    className={"link"}
                    onClick={() => setAnalyticsElement(a)}
                  >
                    {a.name}
                  </button>
                </TableColumn>
                <TableColumn>{a.analytics_element_type.name}</TableColumn>
                <TableColumn>{a.key}</TableColumn>
                <TableColumn>{a.secret}</TableColumn>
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
                analytics_element_type_id: analyticsElementTypes[0].id,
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
                    label={"Type"}
                    optionValueField={"id"}
                    optionDisplayField={"name"}
                    options={analyticsElementTypes}
                  />
                  <TextInput name={"name"} label={"Name"} />
                  <TextInput name={"key"} label={"Key"} />
                  <TextInput name={"secret"} label={"Secret"} />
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
                  <TextInput name={"name"} label={"Name"} />
                  <TextInput name={"key"} label={"Key"} />
                  <TextInput name={"secret"} label={"Secret"} />
                  <div className="modal-action">
                    <div className={"flex items-end gap-x-2"}>
                      {/* if there is a button in form, it will close the modal */}
                      <button
                        className="btn"
                        type={"button"}
                        onClick={() => setAnalyticsElement(undefined)}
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
    </>
  );
}
