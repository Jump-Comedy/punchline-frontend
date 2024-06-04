"use client";
import React, { useState } from "react";
import { PageNameNew } from "@components/page-name-new";
import MenuList from "@components/menu-list";
import { Form, Formik } from "formik";
import { TextInput } from "@components/forms/text-input";
import { useErrorHandler } from "@hooks/error-handler";
import { useCreateMenuMutation } from "@store/adsSlice";

export default function Page({ params }: any) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [createMenu] = useCreateMenuMutation();
  const [render, setRender] = useState(0);

  const handleCreateMenu = useErrorHandler(
    async (values) => {
      await createMenu(values).unwrap();
      setRender((r) => r + 1);
      setShowAddModal(false);
    },
    { successMessage: "Menu created" },
  );
  return (
    <div>
      <PageNameNew title={"Menus"}>
        <button
          onClick={() => setShowAddModal(true)}
          className={"btn btn-sm md:btn-md btn-primary"}
        >
          Create Menu
        </button>
      </PageNameNew>

      <MenuList brand_id={params.brandId} render={render} />

      {showAddModal && (
        <dialog className="modal modal-open">
          <div className="modal-box">
            <Formik
              onSubmit={handleCreateMenu}
              initialValues={{
                brand_id: Number(params.brandId),
                name: "",
              }}
            >
              <Form>
                <h3 className="font-bold text-lg">Create Menu</h3>

                <TextInput name={"menu_name"} label={"Menu Name"} />

                <div className="modal-action">
                  <div className={" flex gap-x-2"}>
                    {/* if there is a button in form, it will close the modal */}
                    <button
                      type="button"
                      className="btn"
                      onClick={() => setShowAddModal(false)}
                    >
                      Close
                    </button>
                    <button className="btn btn-primary">Create</button>
                  </div>
                </div>
              </Form>
            </Formik>
          </div>
        </dialog>
      )}
    </div>
  );
}
