"use client";
import TableColumn from "../../../../components/tables/table-column";
import TableWrapper from "../../../../components/tables/table-wrapper";
import EmptyListState from "../../../../components/empty-list-state";
import TableLink from "../../../../components/tables/table-link";
import { PageNameNew } from "@components/page-name-new";
import React, { useState } from "react";
import CreateContest from "@components/create-contest";
import useContests from "@hooks/contests";
import SmallThumbnail from "@components/small-thumbnail";
import CopyUrl from "@components/copy-url";
import { formatDate } from "@jumpcomedy/utils";
import DeleteContestButton from "@components/delete-contest-button";

export default function Page() {
  const { contests, refetch } = useContests();
  const [showAddModal, setShowAddModal] = useState(false);
  if (!contests) return <div>Loading...</div>;
  return (
    <>
      <PageNameNew title={"Manage Contests"}>
        <button
          onClick={() => setShowAddModal(true)}
          className={"btn btn-primary btn-sm md:btn-md"}
        >
          Create Contest
        </button>
      </PageNameNew>
      {contests.length !== 0 ? (
        <TableWrapper>
          <thead className="bg-gray-50">
            <tr>
              <TableColumn heading={true}>Image</TableColumn>
              <TableColumn heading={true}>Name</TableColumn>
              <TableColumn heading={true}>Game</TableColumn>
              <TableColumn heading={true}>Entries</TableColumn>
              <TableColumn heading={true}>Download QR Code</TableColumn>
              <TableColumn heading={true}>Delete</TableColumn>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {contests.map((c) => (
              <tr key={c.id}>
                <TableColumn>
                  <SmallThumbnail
                    title={"Image"}
                    url={c.thumbnail}
                    showPlaceholder={true}
                  />
                </TableColumn>

                <TableColumn>
                  <TableLink href={`/admin/contests/${c.id}/edit`}>
                    {c.name}
                    <div className={"text-xs text-gray-500"}>
                      {formatDate(c.inserted_at, { hide_day: true })}
                    </div>
                  </TableLink>
                </TableColumn>
                <TableColumn>{c.game.name}</TableColumn>
                <TableColumn>
                  <TableLink href={`/admin/contests/${c.id}/entries`}>
                    Entries
                  </TableLink>
                </TableColumn>
                <TableColumn>
                  <div className={"flex items-center gap-x-2"}>
                    <CopyUrl path={`/store/play?key=${c.key}`}>
                      <div className={"btn btn-xs"}>URL / QR Code</div>
                    </CopyUrl>
                  </div>
                </TableColumn>
                <TableColumn>
                  <DeleteContestButton
                    contestId={c.id}
                    onDelete={() => refetch()}
                    classNames={"btn btn-xs btn-warning"}
                  />
                </TableColumn>
              </tr>
            ))}
          </tbody>
        </TableWrapper>
      ) : (
        <EmptyListState list={contests} message={"No contests exist."} />
      )}

      {showAddModal && (
        <CreateContest
          onCancel={() => setShowAddModal(false)}
          onSuccess={() => {
            refetch();
            setShowAddModal(false);
          }}
        />
      )}
    </>
  );
}
