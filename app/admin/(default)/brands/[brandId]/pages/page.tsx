"use client";
import React, { useEffect, useState } from "react";
import { PageNameNew } from "@components/page-name-new";
import { Form, Formik } from "formik";
import { TextInput } from "@components/forms/text-input";
import useBrand from "@hooks/brand";
import Link from "next/link";
import {
  useCreatePageMutation,
  useDeletePageMutation,
  useUpdatePageSettingMutation,
} from "@store/adsSlice";
import { useErrorHandler } from "@hooks/error-handler";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import GridItem from "@components/grid-item";
import { Page } from "@models/models";
import { EditableField } from "@components/forms/editable-field";
import EditableToggleField from "@components/forms/editable-toggle-field";
import ConfirmPromptButton from "@components/confirm-prompt-button";

export default function Page({ params }: any) {
  const { brand, refetch: refreshBrands } = useBrand(params.brandId);
  const [showAddModal, setShowAddModal] = useState(false);
  const [updatePageSetting] = useUpdatePageSettingMutation();
  const [page, setPage] = useState<Page>();
  const [createPage] = useCreatePageMutation();
  const [deletePage] = useDeletePageMutation();
  const handleDeletePage = useErrorHandler(
    async (page_id) => {
      await deletePage({ page_id }).unwrap();
      refreshBrands();
    },
    { successMessage: "Page deleted" },
  );
  const handleCreatePage = useErrorHandler(
    async (values) => {
      await createPage({ ...values, brand_id: params.brandId }).unwrap();
      setShowAddModal(false);
      refreshBrands();
    },
    { successMessage: "Page created" },
  );

  const handleUpdatePageSetting = useErrorHandler(
    async (values) => {
      await updatePageSetting({ ...values }).unwrap();
      setShowAddModal(false);
      refreshBrands();
    },
    { successMessage: "Page updated" },
  );

  useEffect(() => {
    if (!page || !brand) return;
    setPage(brand.pages.find((p) => p.id === page.id));
  }, [brand]);

  if (!brand) return <div>Loading...</div>;
  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink href={"/admin/brands"} text={"Manage Brands"} />
        <BreadcrumbsLastItem text={`Manage Pages for ${brand.name}`} />
      </BreadcrumbsWrapper>
      <PageNameNew title={"Pages"}>
        <button
          onClick={() => setShowAddModal(true)}
          className={"btn btn-sm md:btn-md btn-primary"}
        >
          Create Page
        </button>
      </PageNameNew>
      <div className={"flex gap-10"}>
        <div className={"w-fit whitespace-nowrap"}>
          {brand.pages.length > 0 && (
            <div className="flex flex-col gap-4">
              {brand.pages.map((p) => (
                <div key={p.id}>
                  <button
                    className={`${page?.id === p.id ? "font-bold" : ""}`}
                    onClick={() => setPage(p)}
                  >
                    {p.name}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
        {page && (
          <div className={"w-full"}>
            <GridItem label={"Name"}>
              <EditableField
                initialValues={{
                  page_id: page.id,
                  name: "name",
                  value: page.name,
                }}
                onSave={handleUpdatePageSetting}
                display={page.name}
              >
                {(props: any) => <TextInput name={"value"} />}
              </EditableField>
            </GridItem>
            <GridItem label={"Show in Menu"}>
              <EditableToggleField
                defaultChecked={page.show_in_menu}
                onValue={true}
                offValue={false}
                onSave={async (value: string) => {
                  await handleUpdatePageSetting({
                    page_id: page.id,
                    name: "show_in_menu",
                    value: Boolean(value),
                  });
                }}
              />{" "}
            </GridItem>
            <GridItem
              label={"External Link"}
              tooltip={
                "If this is on, then you can enter a URL. If it is off, then it goes to the page you designed."
              }
            >
              <div className={"flex gap-x-2 items-center"}>
                <div>
                  <EditableToggleField
                    defaultChecked={page.is_external}
                    onValue={true}
                    offValue={false}
                    onSave={async (value: string) => {
                      await handleUpdatePageSetting({
                        page_id: page.id,
                        name: "is_external",
                        value: Boolean(value),
                      });
                    }}
                  />
                </div>
                {page.is_external && (
                  <div>
                    <EditableField
                      initialValues={{
                        page_id: page.id,
                        name: "url",
                        value: page.url,
                      }}
                      onSave={handleUpdatePageSetting}
                      display={page.url}
                      emptyDisplay={"No URL specified"}
                    >
                      {(props: any) => <TextInput name={"value"} />}
                    </EditableField>
                  </div>
                )}
              </div>
            </GridItem>
            {!page.is_external && (
              <>
                <GridItem
                  label={"Page Handle"}
                  tooltip={"This becomes part of the URL of the page."}
                >
                  <EditableField
                    initialValues={{
                      page_id: page.id,
                      name: "slug",
                      value: page.slug,
                    }}
                    onSave={handleUpdatePageSetting}
                    display={page.slug}
                  >
                    {(props: any) => <TextInput name={"value"} />}
                  </EditableField>{" "}
                </GridItem>
                <GridItem label={"Design"}>
                  <div className={"flex gap-x-2 items-center"}>
                    <Link href={"#"} className={"link"}>
                      Design Page
                    </Link>
                  </div>
                </GridItem>
              </>
            )}
            <GridItem label={"Delete"}>
              <ConfirmPromptButton
                classNames={"btn btn-warning btn-xs"}
                buttonLabel={"Delete"}
                onConfirm={async () => {
                  await handleDeletePage(page.id);
                }}
              />
            </GridItem>
          </div>
        )}
      </div>
      {showAddModal && (
        <dialog className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg">Create Page</h3>
            <p className="py-4">Enter a name and a URL to create a page.</p>

            <Formik onSubmit={handleCreatePage} initialValues={{}}>
              <Form className={"flex flex-col gap-y-4"}>
                <TextInput name={"name"} label={"Page Name"} />

                <div className={"flex join items-center"}>
                  <div className={"join-item bg-gray-200 p-3 text-sm rounded"}>
                    https://jumpcomedy.com/b/{brand.slug}/
                  </div>
                  <TextInput additionalClassNames={"join-item"} name={"slug"} />
                </div>

                <div className="modal-action">
                  {/* if there is a button in form, it will close the modal */}
                  <button
                    className="btn"
                    onClick={() => setShowAddModal(false)}
                  >
                    Close
                  </button>
                  <button className={"btn btn-primary"}>Create</button>
                </div>
              </Form>
            </Formik>
          </div>
        </dialog>
      )}
    </>
  );
}
