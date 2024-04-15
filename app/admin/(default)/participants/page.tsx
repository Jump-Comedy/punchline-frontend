"use client";
import { useGetParticipantsQuery } from "../../../../store/apiSlice";
import * as React from "react";
import Head from "next/head";
import { Participant } from "../../../../models/models";
import Image from "next/image";
import TableWrapper from "../../../../components/tables/table-wrapper";
import TableColumn from "../../../../components/tables/table-column";
import TableLink from "../../../../components/tables/table-link";
import TableActionHeader from "../../../../components/tables/table-action-header";

export default function Page() {
  const { data: users = [], isLoading } = useGetParticipantsQuery();

  return (
    <>
      <Head>
        <title>Manage Comics</title>
      </Head>
      <TableActionHeader
        title={"Comics"}
        description={"Comics who have appeared in shows."}
        linkText={"Add Comic"}
        linkHref={"/admin/participants/create"}
      />
      {!isLoading && (
        <TableWrapper>
          <thead className="bg-gray-50">
            <tr>
              <TableColumn heading={true}>Name</TableColumn>
              <TableColumn heading={true}>Picture</TableColumn>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {users.map((item: Participant) => (
              <tr key={item.id}>
                <TableColumn>
                  <TableLink href={`/admin/participants/${item.id}`}>
                    {item.name}
                  </TableLink>
                </TableColumn>
                <TableColumn>
                  {item.picture && (
                    <Image
                      src={item.picture}
                      alt={item.name}
                      width={50}
                      height={50}
                    />
                  )}
                </TableColumn>
              </tr>
            ))}
          </tbody>
        </TableWrapper>
      )}
    </>
  );
}
