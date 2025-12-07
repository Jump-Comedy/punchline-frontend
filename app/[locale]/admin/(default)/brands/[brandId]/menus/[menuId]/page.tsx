"use client";
import React, { useState, use } from "react";
import { PageNameNew } from "@components/page-name-new";
import MenuItemList from "@components/menu-item-list";
import { Form, Formik, FormikProps } from "formik";
import { TextInput } from "@components/forms/text-input";
import { SelectInput } from "@components/forms/select-input";
import useBrand from "@hooks/brand";
import { useErrorHandler } from "@hooks/error-handler";
import {
  useCreateMenuItemMutation,
  useDeleteMenuItemMutation,
  useReorderMenuItemMutation,
  useUpdateMenuItemMutation,
} from "@store/adsSlice";
import { MenuItem } from "@models/models";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";

const MenuItemForm = ({
  props,
  onCancel,
  brand_id,
}: {
  props: FormikProps<any>;
  onCancel: () => void;
  brand_id: number;
}) => {
  const { brand } = useBrand(brand_id);
  if (!brand) return <div></div>;
  return (
    <dialog className="modal modal-open">
      <div className="modal-box">
        <h3 className="font-bold text-lg">
          {props.initialValues.menu_item_id ? "Edit Menu" : "Create Menu"}
        </h3>
        <div className={"flex flex-col gap-6"}>
          <SelectInput
            defaultDisplay={"Select Page"}
            defaultDisplayValue={""}
            name={"page_id"}
            optionValueField={"id"}
            optionDisplayField={"name"}
            label={"Select Destination"}
            options={brand.pages}
          />

          <TextInput
            name={"url"}
            label={"URL"}
            placeholder={"Enter a URL if you don't specify a page"}
          />

          <TextInput
            name={"label"}
            label={"Link Text"}
            placeholder={"If not specified, defaults to page name"}
          />

          <SelectInput
            name={"target"}
            optionValueField={"id"}
            optionDisplayField={"name"}
            label={"Open in new window?"}
            options={[
              { id: "_top", name: "Same Window" },
              { id: "_blank", name: "New Window" },
            ]}
          />
        </div>

        <div className="modal-action">
          <div className={" flex gap-x-2"}>
            <button type="button" className="btn" onClick={() => onCancel()}>
              Close
            </button>
            <button className="btn btn-primary">
              {props.initialValues.menu_item_id ? "Save" : "Create"}
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
};

function prepareValuesForSubmission(values: any) {
  return {
    ...values,
    page_id: values.page_id ? Number(values.page_id) : undefined,
    url: values.url ? values.url : undefined,
  };
}

export default function Page(props0: any) {
  const params = use(props0.params);
  const [showAddModal, setShowAddModal] = useState(false);
  const [createMenuItem] = useCreateMenuItemMutation();
  const [updateMenuItem] = useUpdateMenuItemMutation();
  const [reorderMenuItem] = useReorderMenuItemMutation();
  const [deleteMenuItem] = useDeleteMenuItemMutation();
  const handleCreateMenuItem = useErrorHandler(
    async (values) => {
      const newValues = prepareValuesForSubmission(values);
      await createMenuItem(newValues).unwrap();
      setShowAddModal(false);
      setRender((r) => r + 1);
    },
    { successMessage: "Menu item created" },
  );
  const handleUpdateMenuItem = useErrorHandler(
    async (values) => {
      const newValues = prepareValuesForSubmission(values);
      await updateMenuItem(newValues).unwrap();
      setMenuItem(undefined);
      setRender((r) => r + 1);
    },
    { successMessage: "Menu item created" },
  );
  const handleReorder = useErrorHandler(async (menu_item_id, direction) => {
    await reorderMenuItem({ menu_item_id, direction }).unwrap();
    setRender((r) => r + 1);
  });
  const handleDeleteMenuItem = useErrorHandler(
    async (menu_item_id) => {
      await deleteMenuItem(menu_item_id).unwrap();
      setRender((r) => r + 1);
    },
    { successMessage: "Deleted Menu Item" },
  );
  const [menuItem, setMenuItem] = useState<MenuItem>();
  const [render, setRender] = useState(0);
  const { brand } = useBrand(params.brandId);
  if (!brand) return <div>Loading...</div>;
  return (
    <div>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink href={"/admin/brands"} text={"Manage Brands"} />
        <BreadcrumbsLink
          href={`/admin/brands/${params.brandId}/menus`}
          text={`Menus for ${brand.name}`}
        />
        <BreadcrumbsLastItem text={`Menu Items`} />
      </BreadcrumbsWrapper>
      <PageNameNew title={"Menu Items"}>
        <button
          className={"btn btn-primary btn-sm md:btn-md"}
          onClick={() => setShowAddModal(true)}
        >
          Add Menu Item
        </button>
      </PageNameNew>

      <MenuItemList
        onEdit={(menu_item) => setMenuItem(menu_item)}
        menu_id={params.menuId}
        render={render}
        onReorder={(menu_item, direction) =>
          handleReorder(menu_item.id, direction)
        }
        onDelete={(menu_item) => handleDeleteMenuItem(menu_item.id)}
      />

      {showAddModal && (
        <Formik
          onSubmit={handleCreateMenuItem}
          initialValues={{
            menu_id: Number(params.menuId),
            target: "",
          }}
        >
          {(props) => (
            <Form>
              <MenuItemForm
                props={props}
                onCancel={() => setShowAddModal(false)}
                brand_id={params.brandId}
              />
            </Form>
          )}
        </Formik>
      )}

      {menuItem && (
        <Formik
          onSubmit={handleUpdateMenuItem}
          initialValues={{
            menu_item_id: Number(menuItem.id),
            page_id: menuItem.page_id,
            target: menuItem.target,
            label: menuItem.label,
            url: menuItem.url,
          }}
        >
          {(props) => (
            <Form>
              <MenuItemForm
                props={props}
                onCancel={() => setMenuItem(undefined)}
                brand_id={params.brandId}
              />
            </Form>
          )}
        </Formik>
      )}
    </div>
  );
}
