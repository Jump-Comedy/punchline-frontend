// src/components/MenuList.tsx
"use client";
import React, { useEffect, useState } from "react";
import useMenus from "@hooks/menus";
import TableWrapper from "@components/tables/table-wrapper";
import TableColumn from "@components/tables/table-column";
import Link from "next/link";
import EmptyListState from "@components/empty-list-state";

interface MenuListProps {
  brand_id: number;
  render: number;
}

export default function MenuList({ brand_id, render }: MenuListProps) {
  const { menus, refetch } = useMenus(brand_id);
  useEffect(() => {
    if (render !== 0) refetch();
  }, [render]);
  if (!menus) {
    return <div>Loading...</div>;
  }

  return (
    <>
      {menus.length !== 0 ? (
        <TableWrapper>
          <thead className="bg-gray-50">
            <tr>
              <TableColumn heading={true}>Name</TableColumn>
              <TableColumn heading={true}>Menu Items</TableColumn>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {menus.map((m) => (
              <tr key={m.id}>
                <TableColumn>{m.name}</TableColumn>
                <TableColumn>
                  <Link
                    className={"link"}
                    href={`/admin/brands/${brand_id}/menus/${m.id}`}
                  >
                    Manage Items
                  </Link>
                </TableColumn>
              </tr>
            ))}
          </tbody>
        </TableWrapper>
      ) : (
        <EmptyListState list={menus} message={"No Menus exist"} />
      )}
    </>
  );
}
