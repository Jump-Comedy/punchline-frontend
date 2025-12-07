"use client";
import { PageNameNew } from "@components/page-name-new";
import {
  useDeleteMailingListSummaryMutation,
  useGetMailingListSummariesQuery,
} from "@store/adsSlice";
import TableWrapper from "@components/tables/table-wrapper";
import TableColumn from "@components/tables/table-column";
import EmptyListState from "@components/empty-list-state";
import React, { useState, use } from "react";
import { MailingListSummary } from "@models/models";
import { formatDate } from "@jumpcomedy/utils";
import MailingListSummaryModal from "@components/mailing-list-summary";
import { useErrorHandler } from "@hooks/error-handler";
import ConfirmPromptButton from "@components/confirm-prompt-button";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import useLiveViewUrl from "@hooks/create-liveview-url";
export default function Page(props: any) {
  const params = use(props.params);
  const { data: summaries, refetch } = useGetMailingListSummariesQuery(
    params.listId,
  );
  const [summary, setSummary] = useState<MailingListSummary>();
  const [showAddModal, setShowAddModal] = useState(false);
  const [deleteMailingListSummary] = useDeleteMailingListSummaryMutation();
  const { createLiveViewUrl } = useLiveViewUrl();
  const handleDelete = useErrorHandler(
    async (mailing_list_summary_id) => {
      await deleteMailingListSummary(mailing_list_summary_id).unwrap();
      refetch();
    },
    { successMessage: "Deleted mailing list summary" },
  );
  if (!summaries || !createLiveViewUrl) return <div>Loading...</div>;
  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink
          href={createLiveViewUrl("/live/admin/mailing-lists")}
          text={"Mailing Lists"}
        />
        <BreadcrumbsLink
          href={createLiveViewUrl(`/live/admin/mailing-lists/${params.listId}`)}
          text={"View Mailing List"}
        />
        <BreadcrumbsLastItem text={"Email Summaries"} />
      </BreadcrumbsWrapper>
      <PageNameNew title={"Email Summaries"}>
        <button
          className={"btn btn-primary btn-sm md:btn-md"}
          onClick={() => setShowAddModal(true)}
        >
          Create Summary
        </button>
      </PageNameNew>
      <p className={"mb-4"}>
        You can receive email summaries of how many people were added to your
        mailing list.
      </p>
      <>
        {summaries.length !== 0 ? (
          <TableWrapper>
            <thead className="bg-gray-50">
              <tr>
                <TableColumn heading={true}>Name</TableColumn>
                <TableColumn heading={true}>Send To</TableColumn>
                <TableColumn heading={true}>Last Checked</TableColumn>
                <TableColumn heading={true}>Next Scheduled</TableColumn>
                <TableColumn heading={true}>Delete</TableColumn>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {summaries.map((m: MailingListSummary) => (
                <tr key={m.id}>
                  <TableColumn>
                    <button className="link" onClick={() => setSummary(m)}>
                      {m.summary_type.name}
                    </button>
                    <div className={"text-gray-500 text-xs"}>
                      {formatDate(m.inserted_at, { hide_day: true })}
                    </div>
                  </TableColumn>
                  <TableColumn>{m.to_email}</TableColumn>
                  <TableColumn>
                    {m.last_sent ? formatDate(m.last_sent) : "Never"}
                  </TableColumn>
                  <TableColumn>{formatDate(m.next_scheduled)}</TableColumn>
                  <TableColumn>
                    <ConfirmPromptButton
                      onConfirm={() => {
                        handleDelete(m.id);
                      }}
                      classNames={"btn btn-warning btn-xs"}
                      buttonLabel={"Delete"}
                    />
                  </TableColumn>
                </tr>
              ))}
            </tbody>
          </TableWrapper>
        ) : (
          <EmptyListState list={summaries} message={"No summaries exist"} />
        )}
      </>{" "}
      {summary && (
        <MailingListSummaryModal
          mailing_list_id={params.listId}
          summary={summary}
          onSave={() => {
            refetch();
            setSummary(undefined);
          }}
          onCancel={() => setSummary(undefined)}
        />
      )}
      {showAddModal && (
        <MailingListSummaryModal
          mailing_list_id={params.listId}
          onSave={() => {
            refetch();
            setShowAddModal(false);
          }}
          onCancel={() => setShowAddModal(false)}
        />
      )}
    </>
  );
}
