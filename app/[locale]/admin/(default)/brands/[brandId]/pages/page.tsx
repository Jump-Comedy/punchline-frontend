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
  useSortPageMutation,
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
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { SortableItem } from "@components/sortable-item";
import { FaGrip } from "react-icons/fa6";
import { FaExternalLinkAlt } from "react-icons/fa";
import getMenuItemResolvedUrl from "@utils/get-menu-item-resolved-url";
import PageSectionHeader from "@components/page-section-header";
import useUpdateBrandSetting from "@hooks/update-brand-setting";

export default function ThisPage({ params }: any) {
  const { brand, refetch: refreshBrands } = useBrand(params.brandId);
  const [showAddModal, setShowAddModal] = useState(false);
  const [pages, setPages] = useState<Page[]>();
  const [updatePageSetting] = useUpdatePageSettingMutation();
  const [sortPage] = useSortPageMutation();
  const [page, setPage] = useState<Page>();
  const [createPage] = useCreatePageMutation();
  const [deletePage] = useDeletePageMutation();
  const { updateBrandSetting } = useUpdateBrandSetting({
    brand_id: Number(params.brandId),
    onSave: () => refreshBrands(),
  });
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { delay: 200, tolerance: 5 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );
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

  const handleDragEnd = useErrorHandler(
    async (event: any) => {
      const { active, over } = event;
      if (active.id !== over.id) {
        setPages((items) => {
          if (!items) return;

          const oldIndex = items.findIndex((p) => p.id === active.id);
          const newIndex = items.findIndex((p) => p.id === over.id);
          return arrayMove(items, oldIndex, newIndex);
        });
      }
      await sortPage({ page_id: active.id, other_page_id: over.id });
      refreshBrands();
    },
    { successMessage: "Reordered page" },
  );

  useEffect(() => {
    if (!brand) return;
    setPage(
      page
        ? brand.pages.find((p) => p.id === page.id)
        : brand.pages
          ? brand.pages[0]
          : undefined,
    );
  }, [brand]);

  useEffect(() => {
    if (!brand) return;
    setPages(brand.pages);
  }, [brand]);

  if (!pages || !brand) return <div>Loading...</div>;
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
      <p className={"mb-6"}>
        You can re-order the pages in the menu by dragging them up or down.
        Click on a page to see other options.
      </p>
      <div className={"flex"}>
        <div className={"w-fit whitespace-nowrap"}>
          {pages.length > 0 && (
            <div className="flex flex-col gap-4">
              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
              >
                <SortableContext
                  items={brand.pages}
                  strategy={verticalListSortingStrategy}
                >
                  {pages.map((p) => (
                    <SortableItem id={p.id} key={p.id}>
                      <div
                        className={`flex gap-x-2 items-center ${p.id === page?.id ? "bg-gray-200 p-4  pr-14 rounded-tl rounded-bl" : "p-4"}`}
                      >
                        <div>
                          <FaGrip />
                        </div>
                        <button
                          className={`${page?.id === p.id ? "font-bold" : ""}`}
                          onClick={() => setPage(p)}
                        >
                          {p.name}
                        </button>
                      </div>
                    </SortableItem>
                  ))}
                </SortableContext>
              </DndContext>
            </div>
          )}
        </div>
        {page && (
          <div className={"w-full pl-4 bg-gray-200 rounded"}>
            <div>
              <GridItem label={"Name"} key={`${page.id}-name`}>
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
            </div>
            <GridItem label={"Show in Menu"} key={`${page.id}-show-in-menu`}>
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
              key={`${page.id}-external-link`}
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
                    offText={"This is a page you design using the editor."}
                    onText={"This is a link to a page you specify."}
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
                      display={
                        <div className={"flex gap-x-2 items-center"}>
                          <div>{page.url ? page.url : "No link specified"}</div>
                          {page.url && (
                            <div>
                              <a href={page.url} target={"_blank"}>
                                <FaExternalLinkAlt />
                              </a>
                            </div>
                          )}
                        </div>
                      }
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
                  key={`${page.id}-slug`}
                  label={"Page Handle"}
                  tooltip={"This becomes part of the URL of the page."}
                >
                  <div className={"flex gap-x-2"}>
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
                    </EditableField>
                    <Link
                      href={`/admin/brands/${brand.id}/pages/${page.id}/editor`}
                      className={"link"}
                    >
                      Design Page
                    </Link>
                    <a
                      className={"link"}
                      target={"_blank"}
                      href={getMenuItemResolvedUrl(brand, page)}
                    >
                      View Page
                    </a>
                  </div>
                </GridItem>
              </>
            )}
            <GridItem label={"Delete"} key={`${page.id}-delete`}>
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
      <div className={"divider"} />
      <PageSectionHeader title={"Common Menu Items"} />
      <GridItem label={"Show 'Find My Tickets' in Menu"}>
        <EditableToggleField
          defaultChecked={brand.show_find_tickets_menu_item}
          onValue={true}
          offValue={false}
          onSave={async (value: string) => {
            await updateBrandSetting({
              brand_id: brand.id,
              name: "show_find_tickets_menu_item",
              value: Boolean(value),
            });
          }}
        />{" "}
      </GridItem>
      {showAddModal && (
        <dialog className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg">Create Page</h3>
            <p className="py-4">
              Enter a name for this page (you can always change it later)
            </p>

            <Formik onSubmit={handleCreatePage} initialValues={{}}>
              <Form className={"flex flex-col gap-y-4"}>
                <TextInput name={"name"} label={"Page Name"} />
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
