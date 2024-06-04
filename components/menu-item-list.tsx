// src/components/MenuItemList.tsx

import React, { useEffect } from "react";
import { useMenuItems } from "@hooks/menu-items";
import TableWrapper from "@components/tables/table-wrapper";
import TableColumn from "@components/tables/table-column";
import EmptyListState from "@components/empty-list-state";
import { MenuItem } from "@models/models";

interface MenuItemListProps {
  menu_id: string;
  render: number;
  onEdit: (menu_item: MenuItem) => void;
}

const MenuItemList: React.FC<MenuItemListProps> = ({
  menu_id,
  render,
  onEdit,
}) => {
  const { menu_items, refetch } = useMenuItems(menu_id);
  useEffect(() => {
    if (render !== 0) refetch();
  }, [render]);
  if (!menu_items) {
    return <div>Loading...</div>;
  }

  return (
    <>
      {menu_items.length !== 0 ? (
        <TableWrapper>
          <thead className="bg-gray-50">
            <tr>
              <TableColumn heading={true}>Page</TableColumn>
              <TableColumn heading={true}>Label</TableColumn>
              <TableColumn heading={true}>Edit</TableColumn>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {menu_items.map((m) => (
              <tr key={m.id}>
                <TableColumn>{m.page ? m.page.name : m.url}</TableColumn>
                <TableColumn>{m.label}</TableColumn>
                <TableColumn>
                  <button onClick={() => onEdit(m)} className={"link"}>
                    Edit
                  </button>
                </TableColumn>
              </tr>
            ))}
          </tbody>
        </TableWrapper>
      ) : (
        <EmptyListState list={menu_items} message={"No menu items exist"} />
      )}
    </>
  );
};

export default MenuItemList;
