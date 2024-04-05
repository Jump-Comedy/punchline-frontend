"use client";
import { useGetCitiesQuery } from "../../../../store/apiSlice";
import * as React from "react";
import Head from "next/head";
import { City } from "../../../../models/models";
import TableLink from "../../../../components/tables/table-link";
import TableWrapper from "../../../../components/tables/table-wrapper";
import TableColumn from "../../../../components/tables/table-column";
import TableActionHeader from "../../../../components/tables/table-action-header";
import { PageName } from "../../../../components/page-name";

export default function Page() {
  const { data: cities = [], isLoading } = useGetCitiesQuery();

  return (
    <>
      <Head>
        <title>Manage Comics</title>
      </Head>
      <PageName title={"Manage Cities"} />
      <TableActionHeader
        title={"Cities"}
        description={"Cities which appear on the main cities page."}
        linkHref={"/admin/cities/create"}
        linkText={"Add City"}
      />
      {!isLoading && (
        <TableWrapper>
          <thead className="bg-gray-50">
            <tr>
              <TableColumn heading={true}>Name</TableColumn>
              <TableColumn heading={true}>Slug</TableColumn>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {cities.map((item: City) => (
              <tr key={item.id}>
                <TableColumn>
                  <TableLink href={`/admin/cities/${item.id}/edit`}>
                    {item.name}
                  </TableLink>
                </TableColumn>
                <TableColumn>{item.slug}</TableColumn>
              </tr>
            ))}
          </tbody>
        </TableWrapper>
      )}
    </>
  );
}
