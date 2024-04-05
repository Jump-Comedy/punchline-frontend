"use client";
import { useDeleteTemplateMutation } from "../../../../store/apiSlice";
import { PageName } from "../../../../components/page-name";
import * as React from "react";
import TableActionHeader from "../../../../components/tables/table-action-header";
import TableWrapper from "../../../../components/tables/table-wrapper";
import EmptyListState from "../../../../components/empty-list-state";
import TableColumn from "../../../../components/tables/table-column";
import TableLink from "../../../../components/tables/table-link";
import { toast, ToastContainer } from "react-toastify";
import { toastOptions } from "../../../../utils/toast-options";
import { formatDate } from "../../../../utils/date";
import useTemplates from "../../../../hooks/templates";

export default function Page() {
  const { templates: gigSheetTemplates, fetch } = useTemplates("gig-sheet");
  const [deleteTemplate] = useDeleteTemplateMutation();

  const deleteGigSheetHandler = async (templateId: string) => {
    try {
      await deleteTemplate(templateId).unwrap();
      fetch();
      toast.success("Gig sheet deleted", toastOptions);
    } catch (e: any) {
      toast.warning("Could not delete gig sheet", toastOptions);
    }
  };

  if (!gigSheetTemplates) return <div>Loading...</div>;

  return (
    <>
      <PageName title={"Manage Gig Sheet Templates"} />
      <ToastContainer />
      <TableActionHeader
        title={"Gig Sheets Templates"}
        linkText={"Add Gig Sheet Template"}
        linkHref={`/admin/gig-sheets/create`}
        description={
          "Send gig sheets to comics based on a template. On this page you can create templates, and you can use the the 'More' menu next to each event to send them to comics."
        }
      />

      {gigSheetTemplates.length ? (
        <TableWrapper>
          <thead className="bg-gray-50">
            <TableColumn heading={true}>Name</TableColumn>
            <TableColumn heading={true}>Created</TableColumn>
            <TableColumn heading={true}>Delete</TableColumn>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {gigSheetTemplates.map((t) => (
              <tr key={t.id}>
                <TableColumn>
                  <TableLink href={`/admin/gig-sheets/${t.id}/edit`}>
                    {t.name}
                  </TableLink>
                </TableColumn>
                <TableColumn>{formatDate(t.created_at)}</TableColumn>
                <TableColumn>
                  <button
                    onClick={() => deleteGigSheetHandler(t.id)}
                    className={"btn btn-sm btn-warning"}
                  >
                    Delete
                  </button>
                </TableColumn>
              </tr>
            ))}
          </tbody>
        </TableWrapper>
      ) : (
        <EmptyListState
          list={gigSheetTemplates}
          message={"No gig templates exist."}
        />
      )}
    </>
  );
}
