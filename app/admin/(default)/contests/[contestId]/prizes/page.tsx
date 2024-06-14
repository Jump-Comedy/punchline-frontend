"use client";
import usePrizes from "@hooks/prizes";
import { PageNameNew } from "@components/page-name-new";
import TableWrapper from "@components/tables/table-wrapper";
import TableColumn from "@components/tables/table-column";
import EmptyListState from "@components/empty-list-state";
import React, { useState } from "react";
import { ContestTabs } from "@components/contest-tabs";
import { Form, Formik, FormikProps } from "formik";
import { TextInput } from "@components/forms/text-input";
import { useErrorHandler } from "@hooks/error-handler";
import {
  UpdatePrizeRequest,
  useCreatePrizeMutation,
  useUpdatePrizeMutation,
} from "@store/adsSlice";
import { Prize } from "@models/models";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import SingleImageUploadAndDisplay from "@components/linktree/single-image-upload-and-display";
import SmallThumbnail from "@components/small-thumbnail";

const PrizeFields = ({ props }: { props: FormikProps<any> }) => (
  <>
    <SingleImageUploadAndDisplay
      instructions={"Prize Image"}
      name={"thumbnail"}
      formProps={props}
    />
    <TextInput name={"name"} label={"Name"} />
    <TextInput name={"winner_message"} label={"Winner Message"} />
    <TextInput name={"win_probability"} label={"Win Probability"} />
    <TextInput name={"max_winners"} label={"Max Winners"} />
  </>
);
export default function Page({ params }: any) {
  const { prizes, refetch } = usePrizes(params.contestId);
  const [showAddModal, setShowAddModal] = useState(false);
  const [prize, setPrize] = useState<Prize>();
  const [createPrize] = useCreatePrizeMutation();
  const [updatePrize] = useUpdatePrizeMutation();

  const handleCreatePrize = useErrorHandler(
    async (values) => {
      await createPrize({
        ...values,
        contest_id: Number(params.contestId),
      }).unwrap();
      setShowAddModal(false);
      refetch();
    },
    {
      successMessage: "Prize added",
    },
  );

  const handleUpdatePrize = useErrorHandler(
    async (values: UpdatePrizeRequest) => {
      await updatePrize(values).unwrap();
      setPrize(undefined);
      refetch();
    },
    {
      successMessage: "Prize saved",
    },
  );
  if (!prizes) return <div>Loading...</div>;

  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink href={"/admin/contests"} text={"Manage Contests"} />
        <BreadcrumbsLastItem text={"Contest Prizes"} />
      </BreadcrumbsWrapper>

      <ContestTabs activeId={"prizes"} contestId={params.contestId} />
      <PageNameNew title={"Prizes"}>
        <button
          onClick={() => setShowAddModal(true)}
          className={"btn btn-sm md:btn-md btn-primary"}
        >
          Create Prize
        </button>
      </PageNameNew>

      {prizes.length > 0 ? (
        <TableWrapper>
          <thead className="bg-gray-50">
            <tr>
              <TableColumn heading={true}>Image</TableColumn>
              <TableColumn heading={true}>Name</TableColumn>
              <TableColumn heading={true}>Win Probability</TableColumn>
              <TableColumn heading={true}>Max Winners</TableColumn>
              <TableColumn heading={true}>Winner Message</TableColumn>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {prizes.map((p) => (
              <tr key={p.id}>
                <TableColumn>
                  <SmallThumbnail
                    title={"Image"}
                    url={p.thumbnail}
                    showPlaceholder={true}
                  />
                </TableColumn>
                <TableColumn>
                  <button className={"link"} onClick={() => setPrize(p)}>
                    {p.name}
                  </button>
                </TableColumn>
                <TableColumn>{p.win_probability}</TableColumn>
                <TableColumn>{p.max_winners}</TableColumn>
                <TableColumn>{p.winner_message}</TableColumn>
              </tr>
            ))}
          </tbody>
        </TableWrapper>
      ) : (
        <EmptyListState list={prizes} message={"No prizes exist"} />
      )}

      {showAddModal && (
        <dialog className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg">Create Prize</h3>
            <p className="py-4">Fill out the following fields:</p>

            <Formik onSubmit={handleCreatePrize} initialValues={{}}>
              {(props) => (
                <Form className={"flex flex-col gap-y-4"}>
                  <PrizeFields props={props} />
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

      {prize && (
        <dialog className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg">Edit Prize</h3>
            <p className="py-4">Fill out the following fields:</p>

            <Formik
              onSubmit={handleUpdatePrize}
              initialValues={{
                ...prize,
              }}
            >
              {(props) => (
                <Form className={"flex flex-col gap-y-4"}>
                  <PrizeFields props={props} />
                  <div className="modal-action">
                    {/* if there is a button in form, it will close the modal */}
                    <button className="btn" onClick={() => setPrize(undefined)}>
                      Close
                    </button>
                    <button className={"btn btn-primary"}>Save</button>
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
