"use client";
import { PageName } from "@components/page-name";
import TableActionHeader from "@components/tables/table-action-header";
import CreateAutomation from "@components/create-automation";
import * as React from "react";
import { useState } from "react";
import { useAutomations } from "@hooks/automations";
import TableWrapper from "@components/tables/table-wrapper";
import TableColumn from "@components/tables/table-column";
import EmptyListState from "@components/empty-list-state";
import Link from "next/link";
import { useSetAutomationStatusMutation } from "@store/apiSlice";
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import { formatDate } from "@jumpcomedy/utils";
import { useErrorHandler } from "@hooks/error-handler";
import ConfirmPromptButton from "@components/confirm-prompt-button";
import { useDeleteAutomationMutation } from "@store/adsSlice";

export default function Page() {
  const [openAddModal, setOpenAddModal] = useState(false);
  const { automations, refresh } = useAutomations();
  const [setAutomationStatus] = useSetAutomationStatusMutation();
  const [deleteAutomation] = useDeleteAutomationMutation();

  const handleDeleteAutomation = useErrorHandler(
    async (automationId: string) => {
      await deleteAutomation(automationId).unwrap();
      refresh();
    },
    { successMessage: "Automation deleted" },
  );

  const updateStatusHandler = useErrorHandler(
    async (automationId: string, enabled: boolean) => {
      await setAutomationStatus({ automationId, enabled }).unwrap();
      refresh();
    },
    { successMessage: "Status changed" },
  );

  if (!automations) return <div>Loading...</div>;
  return (
    <>
      <PageName title={"Automations"} />

      <TableActionHeader
        title={"Automations"}
        linkText={"Add Automation"}
        onClick={() => setOpenAddModal(true)}
        description={"When something happens, make something else happen."}
      />

      {openAddModal && (
        <CreateAutomation onClose={() => setOpenAddModal(false)} />
      )}

      {automations.length !== 0 ? (
        <TableWrapper>
          <thead className="bg-gray-50">
            <tr>
              <TableColumn heading={true}>Name</TableColumn>
              <TableColumn heading={true}>Trigger</TableColumn>
              <TableColumn heading={true}>Action</TableColumn>
              <TableColumn heading={true}>Enabled</TableColumn>
              <TableColumn heading={true}>Delete</TableColumn>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {automations.map((a) => (
              <tr key={a.id}>
                <TableColumn>
                  <Link
                    className={"link"}
                    href={`/admin/automations/${a.id}/trigger-details`}
                  >
                    <div>{a.name}</div>
                    <div className={"text-xs text-gray-500"}>
                      {formatDate(a.created_at)}
                    </div>
                  </Link>
                </TableColumn>
                <TableColumn>{a.trigger?.type?.name}</TableColumn>
                <TableColumn>{a.action?.type?.name}</TableColumn>
                <TableColumn>
                  <div className={"flex gap-x-2 items-center"}>
                    {a.enabled ? (
                      <FaCheckCircle className={"text-green-700 text-xl"} />
                    ) : (
                      <FaTimesCircle className={"text-yellow-500 text-xl"} />
                    )}
                    <button
                      onClick={() => updateStatusHandler(a.id, !a.enabled)}
                      className={"btn btn-xs"}
                    >
                      {a.enabled ? "Turn Off" : "Turn On"}
                    </button>
                  </div>
                </TableColumn>
                <TableColumn>
                  <ConfirmPromptButton
                    buttonLabel={"Delete"}
                    onConfirm={() => handleDeleteAutomation(a.id)}
                    classNames={"btn btn-warning btn-xs"}
                  />
                </TableColumn>
              </tr>
            ))}
          </tbody>
        </TableWrapper>
      ) : (
        <EmptyListState list={automations} message={"No automations exist."} />
      )}
    </>
  );
}
