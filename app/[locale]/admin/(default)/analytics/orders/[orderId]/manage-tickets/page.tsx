"use client";
import { useGetOrderDetailQuery } from "@store/apiSlice";
import { PageNameNew } from "@components/page-name-new";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import React, { use } from "react";
import ManageTicketsList from "@components/manage-tickets-list";
import {
  useAdminAssignTicketsMutation,
  useGetTicketsQuery,
} from "@store/adsSlice";
import useLiveViewUrl from "@hooks/create-liveview-url";

export default function Page(props: any) {
  const params = use(props.params);
  const { data: order } = useGetOrderDetailQuery(params.orderId);
  const { data: tickets, refetch: refetchTickets } = useGetTicketsQuery({
    orderId: params.orderId as string,
  });
  const assignTicketsMutation = useAdminAssignTicketsMutation();
  const { createLiveViewUrl } = useLiveViewUrl();
  if (!order || !tickets || !createLiveViewUrl) return <div>Loading...</div>;
  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink
          href={createLiveViewUrl("/live/orders")}
          text={"Manage Orders"}
        />
        <BreadcrumbsLink
          href={createLiveViewUrl(`/live/admin/orders/${order.id}`)}
          text={`Order ${order.display_id} Details`}
        />
        <BreadcrumbsLastItem text={"Manage Tickets"} />
      </BreadcrumbsWrapper>
      <PageNameNew title={"Manage Tickets"} />
      <ManageTicketsList
        tickets={tickets}
        order={order}
        assignTicketsMutation={assignTicketsMutation}
        onReassignTickets={() => refetchTickets()}
      />
    </>
  );
}
