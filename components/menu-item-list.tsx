// src/components/MenuItemList.tsx

import React, { useEffect } from "react";
import { useMenuItems } from "@hooks/menu-items";
import TableWrapper from "@components/tables/table-wrapper";
import TableColumn from "@components/tables/table-column";
import EmptyListState from "@components/empty-list-state";
import { MenuItem } from "@models/models";
import { FaArrowDown, FaArrowUp } from "react-icons/fa";
import ConfirmPromptButton from "@components/confirm-prompt-button";

interface MenuItemListProps {
  menu_id: string;
  render: number;
  onEdit: (menu_item: MenuItem) => void;
  onReorder: (menu_item: MenuItem, direction: "up" | "down") => void;
  onDelete: (menu_item: MenuItem) => void;
}

const MenuItemList: React.FC<MenuItemListProps> = ({
  menu_id,
  render,
  onEdit,
  onReorder,
  onDelete,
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
              <TableColumn heading={true}>Order</TableColumn>
              <TableColumn heading={true}>Page</TableColumn>
              <TableColumn heading={true}>Label</TableColumn>
              <TableColumn heading={true}>Edit</TableColumn>
              <TableColumn heading={true}>Delete</TableColumn>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {menu_items.map((m, idx) => (
              <tr key={m.id}>
                <TableColumn>
                  <div className={"flex gap-x-2"}>
                    {idx !== 0 && (
                      <button
                        type={"button"}
                        onClick={() => onReorder(m, "up")}
                      >
                        <FaArrowUp className={"text-gray-400"} />
                      </button>
                    )}
                    {idx !== menu_items.length - 1 && (
                      <button
                        type={"button"}
                        onClick={() => onReorder(m, "down")}
                      >
                        <FaArrowDown className={"text-gray-400"} />
                      </button>
                    )}
                  </div>
                </TableColumn>
                <TableColumn>{m.page ? m.page.name : m.url}</TableColumn>
                <TableColumn>{m.label}</TableColumn>
                <TableColumn>
                  <button onClick={() => onEdit(m)} className={"link"}>
                    Edit
                  </button>
                </TableColumn>
                <TableColumn>
                  <ConfirmPromptButton
                    buttonLabel={"Delete"}
                    onConfirm={() => onDelete(m)}
                    classNames={"btn btn-warning btn-xs"}
                  />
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
