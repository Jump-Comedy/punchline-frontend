"use client";
import React, { useState } from "react";
import { PageNameNew } from "@components/page-name-new";
import MenuItemList from "@components/menu-item-list";
import { Form, Formik, FormikProps } from "formik";
import { TextInput } from "@components/forms/text-input";
import { SelectInput } from "@components/forms/select-input";
import useBrand from "@hooks/brand";
import { useErrorHandler } from "@hooks/error-handler";
import {
  useCreateMenuItemMutation,
  useUpdateMenuItemMutation,
} from "@store/adsSlice";
import { MenuItem } from "@models/models";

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
        <h3 className="font-bold text-lg">Create Menu</h3>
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
            <button className="btn btn-primary">Create</button>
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

export default function Page({ params }: any) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [createMenuItem] = useCreateMenuItemMutation();
  const [updateMenuItem] = useUpdateMenuItemMutation();
  const handleCreateMenuItem = useErrorHandler(
    async (values) => {
      console.log("values ", values);

      const newValues = prepareValuesForSubmission(values);
      console.log("new v", newValues);

      await createMenuItem(newValues).unwrap();
      setShowAddModal(false);
      setRender((r) => r + 1);
    },
    { successMessage: "Menu item created" },
  );
  const handleUpdateMenuItem = useErrorHandler(
    async (values) => {
      console.log("values ", values);

      const newValues = prepareValuesForSubmission(values);
      console.log("new v", newValues);

      await updateMenuItem(newValues).unwrap();
      setMenuItem(undefined);
      setRender((r) => r + 1);
    },
    { successMessage: "Menu item created" },
  );
  const [menuItem, setMenuItem] = useState<MenuItem>();
  const [render, setRender] = useState(0);

  return (
    <div>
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
