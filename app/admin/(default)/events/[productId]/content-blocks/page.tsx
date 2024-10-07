"use client";
import { EventTabs } from "@components/event-tabs";
import * as React from "react";
import { useState } from "react";
import {
  useDeleteContentBlockMutation,
  useGetContentBlocksForProductQuery,
  useGetProductQuery,
} from "@store/apiSlice";
import TableActionHeader from "@components/tables/table-action-header";
import TableWrapper from "@components/tables/table-wrapper";
import TableColumn from "@components/tables/table-column";
import EmptyListState from "@components/empty-list-state";
import AddContentBlock from "@components/add-content-block";
import { formatDate } from "@jumpcomedy/utils";
import EditContentBlock from "@components/edit-content-block";
import TableLink from "@components/tables/table-link";
import { useErrorHandler } from "@hooks/error-handler";
import { PageNameNew } from "@components/page-name-new";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";

export default function Page({ params }: any) {
  const { data: contentBlocks, refetch: contentBlocksRefetch } =
    useGetContentBlocksForProductQuery(params.productId);
  const [showAddModal, setShowAddModal] = useState(false);
  const [contentBlockId, setContentBlockId] = useState("");
  const [deleteProductBlock] = useDeleteContentBlockMutation();
  const { data: product } = useGetProductQuery(params.productId);
  const deleteContentBlockHandler = useErrorHandler(
    async (id: string) => {
      await deleteProductBlock(id).unwrap();
      contentBlocksRefetch();
    },
    { successMessage: "Successfully deleted" },
  );
  if (!contentBlocks || !product) return <div>Loading...</div>;
  return (
    <div>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink href={"/admin/events"} text={"Manage Events"} />
        <BreadcrumbsLink
          href={`/admin/events/${product.id}/edit`}
          text={"Edit Event"}
        />
        <BreadcrumbsLastItem text={`Content Cards for ${product.title}`} />
      </BreadcrumbsWrapper>
      <PageNameNew title={"Cards"}>
        <EventTabs activeId={"content-blocks"} product={product} />
      </PageNameNew>
      <TableActionHeader
        onClick={() => setShowAddModal(true)}
        linkText={"Add Card"}
        title={"Cards"}
        description={
          "Cards allow you to add information to your event detail pages."
        }
      />
      {contentBlocks.length !== 0 ? (
        <TableWrapper>
          <thead className="bg-gray-50">
            <TableColumn heading={true}>Title</TableColumn>
            <TableColumn heading={true}>Created</TableColumn>
            <TableColumn heading={true}>Delete</TableColumn>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {contentBlocks.map((cb) => (
              <tr key={cb.id}>
                <TableColumn>
                  <TableLink
                    href={"#"}
                    onClick={(e: any) => {
                      e.preventDefault();
                      setContentBlockId(cb.id);
                    }}
                  >
                    {cb.title}
                  </TableLink>
                </TableColumn>
                <TableColumn>{formatDate(cb.created_at)}</TableColumn>
                <TableColumn>
                  <button
                    className={"btn btn-xs btn-warning"}
                    onClick={(e: any) => {
                      deleteContentBlockHandler(cb.id);
                    }}
                  >
                    Delete
                  </button>
                </TableColumn>
              </tr>
            ))}
          </tbody>
        </TableWrapper>
      ) : (
        <EmptyListState list={contentBlocks} message={"No cards exist."} />
      )}

      {showAddModal && (
        <AddContentBlock
          productId={params.productId}
          onClose={() => setShowAddModal(false)}
          onComplete={() => {
            setShowAddModal(false);
            contentBlocksRefetch();
          }}
        />
      )}
      {contentBlockId && (
        <EditContentBlock
          id={contentBlockId}
          onClose={() => setContentBlockId("")}
          onComplete={() => {
            setContentBlockId("");
            contentBlocksRefetch();
          }}
        />
      )}
    </div>
  );
}
