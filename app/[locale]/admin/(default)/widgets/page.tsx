"use client";

import TableWrapper from "@components/tables/table-wrapper";
import TableColumn from "@components/tables/table-column";
import useWidgets from "@hooks/widgets";
import Link from "next/link";
import ConfirmPromptButton from "@components/confirm-prompt-button";
import { PageNameNew } from "@components/page-name-new";
import EmptyListState from "@components/empty-list-state";
import React, { useState } from "react";
import CreateWidgetModal from "@components/create-widge-modal";
import { useRouter } from "next/navigation";
import { useDeleteWidgetMutation } from "@store/adsSlice";
import { useErrorHandler } from "@hooks/error-handler";
import CopyWidgetCode from "@components/copy-widget-code";

export default function WidgetsPage() {
  const { widgets, refetch } = useWidgets();
  const [deleteWidget] = useDeleteWidgetMutation();
  const router = useRouter();
  const [showAddModal, setShowAddModal] = useState(false);
  const [copyCodeForWidgetId, setCopyCodeForWidgetId] = useState<number>();

  const deleteHandler = useErrorHandler(
    async (id: number) => {
      await deleteWidget(id).unwrap();
      refetch();
    },
    { successMessage: "Deleted successfully" },
  );
  if (!widgets) return <div>Loading...</div>;

  return (
    <div>
      <PageNameNew title={"Widgets"}>
        <button
          onClick={() => setShowAddModal(true)}
          className={"btn btn-sm md:btn-md btn-primary"}
        >
          Create Widget
        </button>
      </PageNameNew>
      <p className={"mb-4"}>
        You can create widgets and embed them on your website to display show
        listings. After you update your website with the widget code once, its
        layout, colors and more can all be controlled from this section without
        updating your website again.
      </p>
      {widgets.length !== 0 && (
        <TableWrapper>
          <thead className="bg-gray-50">
            <tr>
              <TableColumn heading={true}>Name</TableColumn>
              <TableColumn heading={true}>Copy Code</TableColumn>
              <TableColumn heading={true}>Delete</TableColumn>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {widgets.map((widget) => (
              <tr key={widget.id}>
                <TableColumn>
                  <Link className="link" href={`/admin/widgets/${widget.id}`}>
                    {widget.name}
                  </Link>
                </TableColumn>
                <TableColumn>
                  <button
                    onClick={() => setCopyCodeForWidgetId(widget.id)}
                    className={"btn btn-xs"}
                  >
                    Copy Code
                  </button>
                </TableColumn>
                <TableColumn>
                  <ConfirmPromptButton
                    buttonLabel={"Delete"}
                    onConfirm={async () => await deleteHandler(widget.id)}
                    classNames={"btn btn-xs btn-warning"}
                  />
                </TableColumn>
              </tr>
            ))}
          </tbody>
        </TableWrapper>
      )}
      {widgets.length === 0 && (
        <EmptyListState list={widgets} message={"No widgets exist"} />
      )}
      {showAddModal && (
        <CreateWidgetModal
          onClose={() => setShowAddModal(false)}
          onSuccess={(widget_id: number) => {
            setShowAddModal(false);
            router.push(`/admin/widgets/${widget_id}`);
          }}
        />
      )}
      {copyCodeForWidgetId && (
        <CopyWidgetCode
          widget_id={copyCodeForWidgetId}
          onCancel={() => setCopyCodeForWidgetId(undefined)}
          onCopy={() => setCopyCodeForWidgetId(undefined)}
        />
      )}
    </div>
  );
}
