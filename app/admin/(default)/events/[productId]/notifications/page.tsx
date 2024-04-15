"use client";
import {
  useDeleteNotificationSubscriptionMutation,
  useGetProductQuery,
  useGetProductSaleNotificationSubscriptionsQuery,
} from "../../../../../../store/apiSlice";
import { PageName } from "../../../../../../components/page-name";
import { EventTabs } from "../../../../../../components/event-tabs";
import Link from "next/link";
import * as React from "react";
import { useState } from "react";
import TableWrapper from "../../../../../../components/tables/table-wrapper";
import EmptyListState from "../../../../../../components/empty-list-state";
import TableColumn from "../../../../../../components/tables/table-column";
import { formatDate } from "../../../../../../utils/date";
import AddProductNotification from "../../../../../../components/add-product-notification";
import TableActionHeader from "../../../../../../components/tables/table-action-header";
import { useToastErrorHandler } from "../../../../../../hooks/toast-error-handler";
import { PageNameNew } from "../../../../../../components/page-name-new";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";

export default function Page({ params }: any) {
  const { data: items, refetch } =
    useGetProductSaleNotificationSubscriptionsQuery(params.productId);
  const [deleteNotificationSubscription] =
    useDeleteNotificationSubscriptionMutation();
  const [showAddModal, setShowAddModal] = useState(false);
  const { data: product } = useGetProductQuery(params.productId);

  const deleteNotificationSubscriptionHandler = useToastErrorHandler(
    async (id: string) => {
      await deleteNotificationSubscription(id).unwrap();
      refetch();
    },
    "Successfully deleted",
  );
  if (!items || !product) return <div>Loading...</div>;
  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink href={"/admin/events"} text={"Manage Events"} />
        <BreadcrumbsLink
          href={`/admin/events/${product.id}/edit`}
          text={"Edit Event"}
        />
        <BreadcrumbsLastItem text={`Notifications for ${product.title}`} />
      </BreadcrumbsWrapper>
      <PageNameNew title={"Notifications"}>
        <EventTabs activeId={"notifications"} product={product} />
      </PageNameNew>
      <TableActionHeader
        onClick={() => setShowAddModal(true)}
        linkText={"Add Email"}
        title={"Notifications"}
        description={
          "By default when a new order happens we only notify the person who created the event. You can add additional emails which will get notified whenever there is a new order for this event."
        }
      />
      {items.length !== 0 ? (
        <TableWrapper>
          <thead className="bg-gray-50">
            <tr>
              <TableColumn heading={true}>Email</TableColumn>
              <TableColumn heading={true}>Date Created</TableColumn>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {items.map((i) => (
              <tr key={i.id}>
                <TableColumn>{i.email}</TableColumn>
                <TableColumn>{formatDate(i.created_at)}</TableColumn>
                <TableColumn>
                  <button
                    className={"btn btn-xs btn-warning"}
                    onClick={(e: any) => {
                      deleteNotificationSubscriptionHandler(i.id);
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
        <EmptyListState
          list={items}
          message={"No notifications found for this event."}
        />
      )}
      {showAddModal && (
        <AddProductNotification
          productId={params.productId}
          onClose={() => setShowAddModal(false)}
          onComplete={() => {
            setShowAddModal(false);
            refetch();
          }}
        />
      )}
    </>
  );
}
