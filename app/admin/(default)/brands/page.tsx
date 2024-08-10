"use client";
import useBrands from "@hooks/brands";
import { PageNameNew } from "@components/page-name-new";
import React, { useState } from "react";
import TableWrapper from "@components/tables/table-wrapper";
import TableColumn from "@components/tables/table-column";
import EmptyListState from "@components/empty-list-state";
import { Form, Formik } from "formik";
import { TextInput } from "@components/forms/text-input";
import { useCreateBrandMutation } from "@store/adsSlice";
import { useErrorHandler } from "@hooks/error-handler";
import { selectAccount } from "@store/account-slice";
import { useSelector } from "react-redux";
import Link from "next/link";
import SmallThumbnail from "@components/small-thumbnail";
import SingleImageUploadAndDisplay from "@components/linktree/single-image-upload-and-display";
import { Brand } from "@models/models";
import { FaLink } from "react-icons/fa";
import { useDocumentTitle } from "usehooks-ts";
import Image from "next/image";

function getUrl(b: Brand) {
  return b.domain ? b.domain : `https://jumpcomedy.com/b/${b.slug}`;
}
export default function Page() {
  useDocumentTitle("Brands");

  const { brands, refetch: refetchBrands } = useBrands();
  const account = useSelector(selectAccount);
  const [createBrand] = useCreateBrandMutation();
  const [showAddModal, setShowAddModal] = useState(false);

  const onImageValidationFailed = useErrorHandler(async (e: Error) => {
    throw e;
  });

  const handleCreateBrand = useErrorHandler(
    async (values: any) => {
      if (!account) return;
      await createBrand({ ...values, account_id: account.id }).unwrap();
      setShowAddModal(false);
      refetchBrands();
    },
    { successMessage: "Brand created" },
  );
  if (!brands) return <div>Loading...</div>;
  return (
    <>
      <PageNameNew title={"Brands"}>
        <button
          onClick={() => setShowAddModal(true)}
          className={"btn btn-sm md:btn-md btn-primary"}
        >
          Create Brand
        </button>
      </PageNameNew>

      {brands.length > 0 ? (
        <TableWrapper>
          <thead className="bg-gray-50">
            <tr>
              <th></th>
              <TableColumn heading={true}>Name</TableColumn>
              <TableColumn heading={true}>Pages</TableColumn>
              <TableColumn heading={true}>Menus</TableColumn>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {brands.map((b) => (
              <tr key={b.id}>
                <TableColumn>
                  <div className="w-16 md:w-24 h-auto">
                    <Image
                      alt={"Logo"}
                      src={b.thumbnail}
                      width={0}
                      height={0}
                      sizes="100vw"
                      style={{ width: "100%", height: "auto" }} // optional
                    />
                  </div>
                </TableColumn>
                <TableColumn>
                  <div className={"flex flex-col"}>
                    <Link
                      className={"link"}
                      href={`/admin/brands/${b.id}/settings`}
                    >
                      {b.name}
                    </Link>
                    <div className={"text-xs flex gap-x-2 items-center"}>
                      <div>{getUrl(b)}</div>
                      <div>
                        <Link href={getUrl(b)} target={"_blank"}>
                          <FaLink />
                        </Link>
                      </div>
                    </div>
                  </div>
                </TableColumn>
                <TableColumn>
                  <Link className={"link"} href={`/admin/brands/${b.id}/pages`}>
                    Manage Pages
                  </Link>
                </TableColumn>
                <TableColumn>
                  <Link className={"link"} href={`/admin/brands/${b.id}/menus`}>
                    Manage Menus
                  </Link>
                </TableColumn>
              </tr>
            ))}
          </tbody>
        </TableWrapper>
      ) : (
        <EmptyListState list={brands} message={"No brands exist"} />
      )}

      {showAddModal && (
        <dialog className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg">Create Brand</h3>
            <p className="py-4">
              Provide a name, logo, and URL to create a brand.
            </p>

            <Formik onSubmit={handleCreateBrand} initialValues={{}}>
              {(props) => (
                <Form className={"flex flex-col gap-y-4"}>
                  <TextInput name={"name"} label={"Brand Name"} />
                  <div>
                    <span className={"label-text"}>Brand Logo</span>
                    <SingleImageUploadAndDisplay
                      onValidationFailed={onImageValidationFailed}
                      formProps={props}
                    />
                  </div>
                  <div className={"flex join items-center"}>
                    <div
                      className={"join-item bg-gray-200 p-3 text-sm rounded"}
                    >
                      https://jumpcomedy.com/b/
                    </div>
                    <TextInput
                      additionalClassNames={"join-item"}
                      name={"slug"}
                    />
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
              )}
            </Formik>
          </div>
        </dialog>
      )}
    </>
  );
}
