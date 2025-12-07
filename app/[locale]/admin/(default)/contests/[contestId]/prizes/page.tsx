"use client";
import usePrizes from "@hooks/prizes";
import { PageNameNew } from "@components/page-name-new";
import TableWrapper from "@components/tables/table-wrapper";
import TableColumn from "@components/tables/table-column";
import EmptyListState from "@components/empty-list-state";
import React, { useState, use } from "react";
import { ContestTabs } from "@components/contest-tabs";
import { Form, Formik, FormikProps } from "formik";
import { TextInput } from "@components/forms/text-input";
import { useErrorHandler } from "@hooks/error-handler";
import {
  UpdatePrizeRequest,
  useCreatePrizeMutation,
  useDeletePrizeMutation,
  useUpdatePrizeMutation,
} from "@store/adsSlice";
import { Prize } from "@models/models";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import SingleImageUploadAndDisplay from "@components/linktree/single-image-upload-and-display";
import SmallThumbnail from "@components/small-thumbnail";
import { SelectInput } from "@components/forms/select-input";
import { PRIZE_PERIODS } from "@utils/reference";
import { formatDate } from "@jumpcomedy/utils";
import ConfirmPromptButton from "@components/confirm-prompt-button";
const humanizeDuration = require("humanize-duration");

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
    <div className={"flex gap-x-2 items-center"}>
      <SelectInput
        defaultDisplay={"No Period Limits"}
        defaultDisplayValue="0"
        options={PRIZE_PERIODS}
        optionDisplayField={"name"}
        optionValueField={"id"}
        name={"period_duration_in_seconds"}
        label={"Prize Period"}
      />
      <TextInput
        name={"max_winners_per_period"}
        label={"Max Winners Per Period"}
      />
    </div>
  </>
);
export default function Page(props0: any) {
  const params = use(props0.params);
  const { prizes, refetch } = usePrizes(params.contestId);
  const [showAddModal, setShowAddModal] = useState(false);
  const [prize, setPrize] = useState<Prize>();
  const [createPrize] = useCreatePrizeMutation();
  const [updatePrize] = useUpdatePrizeMutation();
  const [deletePrize] = useDeletePrizeMutation();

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

  const handleDeletePrize = useErrorHandler(
    async (prize_id) => {
      await deletePrize(prize_id).unwrap();
      refetch();
    },
    {
      successMessage: "Prize deleted",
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
              <TableColumn heading={true}>Max Lifetime Winners</TableColumn>
              <TableColumn heading={true}>Max Winners Per Period</TableColumn>
              <TableColumn heading={true}>Winner Message</TableColumn>
              <TableColumn heading={true}>Delete</TableColumn>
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
                  <div className={"flex flex-col items-start"}>
                    <button className={"link"} onClick={() => setPrize(p)}>
                      {p.name}
                    </button>
                    <div className={"text-xs text-gray-500"}>
                      {formatDate(p.inserted_at)}
                    </div>
                  </div>
                </TableColumn>
                <TableColumn>{p.win_probability}%</TableColumn>
                <TableColumn>{p.max_winners}</TableColumn>
                <TableColumn>
                  {p.max_winners_per_period && p.period_duration_in_seconds ? (
                    <div>
                      {p.max_winners_per_period}/
                      {humanizeDuration(p.period_duration_in_seconds * 1000)}
                    </div>
                  ) : (
                    "None"
                  )}
                </TableColumn>
                <TableColumn>{p.winner_message}</TableColumn>
                <TableColumn>
                  <ConfirmPromptButton
                    buttonLabel={"Delete"}
                    onConfirm={() => handleDeletePrize(p.id)}
                    classNames={"btn btn-xs btn-warning"}
                  />
                </TableColumn>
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
