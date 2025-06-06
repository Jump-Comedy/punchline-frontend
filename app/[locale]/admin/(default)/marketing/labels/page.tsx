"use client";
import useLabels from "@hooks/labels";
import React, { useState } from "react";
import { PageNameNew } from "@components/page-name-new";
import { useCreateLabelMutation } from "@store/adsSlice";
import { Form, Formik } from "formik";
import { TextInput } from "@components/forms/text-input";
import { useErrorHandler } from "@hooks/error-handler";
import { useSelector } from "react-redux";
import { selectAccount } from "@store/account-slice";
import TableColumn from "@components/tables/table-column";
import TableWrapper from "@components/tables/table-wrapper";
import EmptyListState from "@components/empty-list-state";
import { useDocumentTitle } from "usehooks-ts";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import useLiveViewUrl from "@hooks/create-liveview-url";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";

export default function Page() {
  useDocumentTitle("Subscriber Labels");
  const { labels, refetch } = useLabels();
  const account = useSelector(selectAccount);
  const [showAddModal, setShowAddModal] = useState(false);
  const [createLabel] = useCreateLabelMutation();
  const { createLiveViewUrl } = useLiveViewUrl();

  const handleCreateLabel = useErrorHandler(
    async (values) => {
      if (!account) return;
      await createLabel({ ...values, account_id: account.id }).unwrap();
      setShowAddModal(false);
      refetch();
    },
    { successMessage: "Label created" },
  );
  if (!labels || !createLiveViewUrl) return <div>Loading...</div>;

  return (
    <div>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink
          href={createLiveViewUrl("/live/admin/mailing-lists")}
          text={"Mailing Lists"}
        />
        <BreadcrumbsLastItem text={"Labels"} />
      </BreadcrumbsWrapper>
      <PageNameNew title={"Labels"}>
        <button
          onClick={() => setShowAddModal(true)}
          className={"btn btn-primary btn-sm md:btn-md"}
        >
          Create Label
        </button>
      </PageNameNew>

      {labels.length !== 0 ? (
        <TableWrapper>
          <thead>
            <tr>
              <TableColumn heading={true}>Name</TableColumn>
            </tr>
          </thead>
          <tbody>
            {labels.map((label) => (
              <tr key={label.id}>
                <TableColumn>{label.name}</TableColumn>
              </tr>
            ))}
          </tbody>
        </TableWrapper>
      ) : (
        <EmptyListState list={labels} message={"No labels exist"} />
      )}

      {showAddModal && (
        <dialog className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg">Create Label</h3>
            <p className="py-4">Enter a label name.</p>

            <Formik onSubmit={handleCreateLabel} initialValues={{}}>
              {(props) => (
                <Form className={"flex flex-col gap-y-4"}>
                  <TextInput name={"name"} label={"Label Name"} />
                  <div className="modal-action">
                    {/* if there is a button in form, it will close the modal */}
                    <button
                      className="btn"
                      onClick={() => setShowAddModal(false)}
                    >
                      Close
                    </button>
                    <button className={"btn btn-primary"}>Create</button>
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
