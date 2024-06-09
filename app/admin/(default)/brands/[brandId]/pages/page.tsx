"use client";
import React, { useState } from "react";
import { PageNameNew } from "@components/page-name-new";
import { Form, Formik } from "formik";
import { TextInput } from "@components/forms/text-input";
import useBrand from "@hooks/brand";
import TableWrapper from "@components/tables/table-wrapper";
import TableColumn from "@components/tables/table-column";
import Link from "next/link";
import EmptyListState from "@components/empty-list-state";
import { useCreatePageMutation } from "@store/adsSlice";
import { useErrorHandler } from "@hooks/error-handler";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";

export default function Page({ params }: any) {
  const { brand, refetch: refreshBrands } = useBrand(params.brandId);
  const [showAddModal, setShowAddModal] = useState(false);
  const [createPage] = useCreatePageMutation();
  const handleCreatePage = useErrorHandler(
    async (values) => {
      await createPage({ ...values, brand_id: params.brandId }).unwrap();
      setShowAddModal(false);
      refreshBrands();
    },
    { successMessage: "Page created" },
  );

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
      {brand.pages.length > 0 ? (
        <TableWrapper>
          <thead className="bg-gray-50">
            <tr>
              <TableColumn heading={true}>Name</TableColumn>
              <TableColumn heading={true}>URL</TableColumn>
              <TableColumn heading={true}>Edit</TableColumn>
              <TableColumn heading={true}>View</TableColumn>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {brand.pages.map((p) => (
              <tr key={p.id}>
                <TableColumn>{p.name}</TableColumn>
                <TableColumn>{p.slug}</TableColumn>
                <TableColumn>
                  <Link
                    className={"link"}
                    href={`/admin/brands/${brand.id}/pages/${p.id}/editor`}
                  >
                    Edit Page
                  </Link>
                </TableColumn>
                <TableColumn>
                  <Link
                    target={"_blank"}
                    className={"link"}
                    href={`/b/${brand.slug}/${p.slug}`}
                  >
                    View Page
                  </Link>
                </TableColumn>
              </tr>
            ))}
          </tbody>
        </TableWrapper>
      ) : (
        <EmptyListState list={brand.pages} message={"No pages exist"} />
      )}
      {showAddModal && (
        <dialog className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg">Create Brand</h3>
            <p className="py-4">Enter a name and a URL to create a brand.</p>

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
