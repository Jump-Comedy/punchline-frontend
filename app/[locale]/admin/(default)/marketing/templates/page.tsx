"use client";
import { useDeleteTemplateMutation } from "@store/adsSlice";
import { PageName } from "@components/page-name";
import * as React from "react";
import TableActionHeader from "@components/tables/table-action-header";
import TableWrapper from "@components/tables/table-wrapper";
import EmptyListState from "@components/empty-list-state";
import TableColumn from "@components/tables/table-column";
import TableLink from "@components/tables/table-link";
import { MarketingTabs } from "@components/mailing-list-tabs";
import { formatDate } from "@jumpcomedy/utils";
import useTemplates from "@hooks/templates";
import { useErrorHandler } from "@hooks/error-handler";

export default function Page() {
  const { templates, fetch } = useTemplates("campaign-template");
  const [deleteGigSheet] = useDeleteTemplateMutation();

  const deleteTemplateHandler = useErrorHandler(
    async (templateId: string) => {
      await deleteGigSheet(templateId).unwrap();
      fetch();
    },
    { successMessage: "Template deleted" },
  );

  if (!templates) return <div>Loading...</div>;

  return (
    <>
      <MarketingTabs activeId={"templates"} />
      <PageName title={"Manage Templates"} />
      <TableActionHeader
        title={"Templates"}
        linkText={"Add Template"}
        linkHref={`/admin/marketing/templates/create`}
        description={
          "These are templates for your Email campaigns.  Be sure to put the marker {{{content}}} where you want your email content inserted."
        }
      />

      {templates.length ? (
        <TableWrapper>
          <thead className="bg-gray-50">
            <TableColumn heading={true}>Name</TableColumn>
            <TableColumn heading={true}>Created</TableColumn>
            <TableColumn heading={true}>Delete</TableColumn>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {templates.map((t) => (
              <tr key={t.id}>
                <TableColumn>
                  <TableLink
                    href={`/admin/marketing/campaigns/email-builder?templateId=${t.id}`}
                  >
                    {t.name}
                  </TableLink>
                </TableColumn>
                <TableColumn>{formatDate(t.created_at)}</TableColumn>
                <TableColumn>
                  <button
                    onClick={() => deleteTemplateHandler(t.id)}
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
        <EmptyListState list={templates} message={"No templates exist."} />
      )}
    </>
  );
}
