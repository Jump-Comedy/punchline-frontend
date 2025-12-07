"use client";
import { useGetVenueQuery, useGetVenueTicketStatsQuery } from "@store/adsSlice";
import { PageNameNew } from "@components/page-name-new";
import TableWrapper from "@components/tables/table-wrapper";
import TableColumn from "@components/tables/table-column";
import { formatDate } from "@jumpcomedy/utils";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import React, { use } from "react";

export default function Page(props: any) {
  const params = use(props.params);
  const { data: venue } = useGetVenueQuery(params.venueId);
  const { data: ticket_stats } = useGetVenueTicketStatsQuery(params.venueId);

  if (!venue || !ticket_stats) return <></>;

  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink href={"/admin/venue-manager"} text={"Venue Manager"} />
        <BreadcrumbsLastItem text={`Ticket Stats for ${venue.name}`} />
      </BreadcrumbsWrapper>
      <PageNameNew title={`${venue.name} Ticket Stats`} />

      {ticket_stats.length === 0 && <div>No shows found</div>}
      {ticket_stats.length > 0 && (
        <TableWrapper>
          <thead className="bg-gray-50">
            <tr>
              <TableColumn heading={true}>Show</TableColumn>
              <TableColumn heading={true}>Tickets Sold</TableColumn>
              <TableColumn heading={true}>Tickets Checked-In</TableColumn>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200 bg-white">
            {ticket_stats.map((t: any, idx: number) => (
              <tr key={idx}>
                <TableColumn>
                  {t.title}
                  <div className={"text-xs text-gray-500"}>
                    {formatDate(t.starts_at)}
                  </div>
                </TableColumn>
                <TableColumn>{t.net_tickets_sold}</TableColumn>
                <TableColumn>{t.tickets_checked_in}</TableColumn>
              </tr>
            ))}
          </tbody>
        </TableWrapper>
      )}
    </>
  );
}
