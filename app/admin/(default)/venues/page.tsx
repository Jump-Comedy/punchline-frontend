"use client";
import * as React from "react";
import { useGetVenuesQuery } from "../../../../store/apiSlice";
import Head from "next/head";
import { Venue } from "../../../../models/models";
import TableWrapper from "../../../../components/tables/table-wrapper";
import TableColumn from "../../../../components/tables/table-column";
import TableLink from "../../../../components/tables/table-link";
import TableActionHeader from "../../../../components/tables/table-action-header";
import { PageName } from "../../../../components/page-name";

export default function Page() {
  const { data: venues } = useGetVenuesQuery();
  return (
    <>
      <Head>
        <title>Manage Venues</title>
      </Head>
      <PageName title={"Manage Venues"} />
      <TableActionHeader
        title={"Venues"}
        description={"Available venues."}
        linkText={"Add Venue"}
        linkHref={`/admin/venues/create`}
      />
      <>
        {venues && venues?.length !== 0 ? (
          <TableWrapper>
            <thead className="bg-gray-50">
              <tr>
                <TableColumn heading={true}>Name</TableColumn>
                <TableColumn heading={true}>Address</TableColumn>
                <TableColumn heading={true}>Slug</TableColumn>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {venues.map((item: Venue) => (
                <tr key={item.id}>
                  <TableColumn>
                    <TableLink href={`/admin/venues/${item.id}`}>
                      {item.name}
                    </TableLink>
                  </TableColumn>
                  <TableColumn>
                    {item.address} {item.city.name} {item.province}
                  </TableColumn>
                  <TableColumn>{item.slug}</TableColumn>
                </tr>
              ))}
            </tbody>
          </TableWrapper>
        ) : (
          "No venues to manage."
        )}
      </>
    </>
  );
}
