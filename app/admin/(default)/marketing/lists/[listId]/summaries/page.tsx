"use client";
import { PageNameNew } from "@components/page-name-new";
import { useGetMailingListSummariesQuery } from "@store/adsSlice";
import TableWrapper from "@components/tables/table-wrapper";
import TableColumn from "@components/tables/table-column";
import EmptyListState from "@components/empty-list-state";
import React, { useState } from "react";
import { MailingListSummary } from "@models/models";
import { formatDate } from "@jumpcomedy/utils";
import MailingListSummaryModal from "@components/mailing-list-summary";

export default function Page({ params }: any) {
  const { data: summaries, refetch } = useGetMailingListSummariesQuery(
    params.listId,
  );
  const [summary, setSummary] = useState<MailingListSummary>();
  const [showAddModal, setShowAddModal] = useState(false);
  if (!summaries) return <div>Loading...</div>;
  return (
    <>
      <PageNameNew title={"Email Summaries"}>
        <button
          className={"btn btn-primary btn-sm md:btn-md"}
          onClick={() => setShowAddModal(true)}
        >
          Create Summary
        </button>
      </PageNameNew>
      <>
        {summaries.length !== 0 ? (
          <TableWrapper>
            <thead className="bg-gray-50">
              <tr>
                <TableColumn heading={true}>Name</TableColumn>
                <TableColumn heading={true}>Last Sent</TableColumn>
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
                  <TableColumn>
                    {m.last_sent ? formatDate(m.last_sent) : "Never"}
                  </TableColumn>
                  <TableColumn>{formatDate(m.next_scheduled)}</TableColumn>
                  <TableColumn>
                    <button className={"btn btn-warning btn-xs"}>Delete</button>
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
          onSave={() => refetch()}
          onCancel={() => setSummary(undefined)}
        />
      )}
      {showAddModal && (
        <MailingListSummaryModal
          mailing_list_id={params.listId}
          onSave={() => refetch()}
          onCancel={() => setShowAddModal(false)}
        />
      )}
    </>
  );
}
