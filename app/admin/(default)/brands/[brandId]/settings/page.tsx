"use client";
import React from "react";
import { PageNameNew } from "@components/page-name-new";
import useBrand from "@hooks/brand";
import { useUpdateBrandSettingMutation } from "@store/adsSlice";
import { EditableField } from "@components/forms/editable-field";
import { TextInput } from "@components/forms/text-input";
import { useErrorHandler } from "@hooks/error-handler";
import DomainStatus from "@components/domain-status";
import Image from "next/image";
import SingleImageUploadAndDisplay from "@components/linktree/single-image-upload-and-display";
import { SelectInput } from "@components/forms/select-input";
import useMenus from "@hooks/menus";
import Link from "next/link";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
export default function Page({ params }: any) {
  const { brand, refetch } = useBrand(params.brandId);
  const { menus } = useMenus(params.brandId);

  const [updateBrandSetting] = useUpdateBrandSettingMutation();
  const handleUpdateBrandSetting = useErrorHandler(
    async (values) => {
      if (!brand) return;
      await updateBrandSetting({
        value: values.value,
        name: values.name,
        brand_id: brand.id,
      }).unwrap();
      refetch();
    },
    { successMessage: "Updated setting" },
  );
  if (!brand || !menus) return <div>Loading...</div>;

  return (
    <div>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink href={"/admin/brands"} text={"Manage Brands"} />
        <BreadcrumbsLastItem text={`Manage Settings for ${brand.name}`} />
      </BreadcrumbsWrapper>
      <PageNameNew title={"Brand Settings"} />

      <div className="overflow-x-auto">
        <table className="table table-lg">
          <tbody>
            <tr>
              <th>Name</th>
              <td>
                <div
                  className={"flex flex-col md:flex-row items-center gap-x-2"}
                >
                  <div>
                    <EditableField
                      initialValues={{ value: brand.name, name: "name" }}
                      display={brand.name}
                      onSave={handleUpdateBrandSetting}
                      emptyDisplay={"Add Brand Name"}
                    >
                      {(props: any) => <TextInput name={"value"} />}
                    </EditableField>
                  </div>
                  {brand.domain && (
                    <div>
                      <DomainStatus domain={brand.domain} />
                    </div>
                  )}
                </div>
              </td>
            </tr>
            <tr>
              <th>Domain</th>
              <td>
                <div
                  className={"flex flex-col md:flex-row items-center gap-x-2"}
                >
                  <div>
                    <EditableField
                      initialValues={{ value: brand.domain, name: "domain" }}
                      display={brand.domain}
                      onSave={handleUpdateBrandSetting}
                      emptyDisplay={"Add Domain"}
                    >
                      {(props: any) => <TextInput name={"value"} />}
                    </EditableField>
                  </div>
                  {brand.domain && (
                    <div>
                      <DomainStatus domain={brand.domain} />
                    </div>
                  )}
                </div>
              </td>
            </tr>
            <tr>
              <td>
                <div className={"flex flex-col"}>
                  <div className={"font-bold"}>URL Suffix</div>
                  <div className={"text-xs text-gray-500"}>
                    URL for your brand if you do not use custom domains
                  </div>
                  <div className={"text-xs text-gray-500"}>
                    jumpcomedy.com/b/{brand.slug}
                  </div>
                </div>
              </td>
              <td>
                <div
                  className={"flex flex-col md:flex-row items-center gap-x-2"}
                >
                  <div>
                    <EditableField
                      initialValues={{ value: brand.slug, name: "slug" }}
                      display={brand.slug}
                      onSave={handleUpdateBrandSetting}
                      emptyDisplay={"Add Slug"}
                    >
                      {(props: any) => <TextInput name={"value"} />}
                    </EditableField>
                  </div>
                </div>
              </td>
            </tr>
            <tr>
              <th>Brand Logo</th>
              <td>
                <div className={"flex items-center gap-x-2"}>
                  <div>
                    <EditableField
                      initialValues={{
                        value: brand.thumbnail,
                        name: "thumbnail",
                      }}
                      display={
                        <>
                          {brand.thumbnail ? (
                            <Image
                              alt={brand.name}
                              width={200}
                              height={200}
                              src={brand.thumbnail}
                            />
                          ) : (
                            "Add Logo"
                          )}
                        </>
                      }
                      onSave={handleUpdateBrandSetting}
                    >
                      {(props: any) => (
                        <SingleImageUploadAndDisplay
                          formProps={props}
                          name={"value"}
                        />
                      )}
                    </EditableField>
                  </div>
                </div>
              </td>
            </tr>
            <tr>
              <th>Default Menu</th>
              <td>
                <div className={"flex items-center gap-x-2"}>
                  <div>
                    <>
                      {menus.length !== 0 ? (
                        <EditableField
                          saveMessage={"Successfully updated default menu"}
                          valueType={"integer"}
                          initialValues={{
                            value: brand.default_menu?.id,
                            name: "default_menu_id",
                          }}
                          display={brand.default_menu?.name}
                          onSave={handleUpdateBrandSetting}
                          emptyDisplay={"Set Default Menu"}
                        >
                          {(props: any) => (
                            <SelectInput
                              defaultDisplay={"Select Menu"}
                              defaultDisplayValue={""}
                              name={"value"}
                              options={menus}
                              optionValueField={"id"}
                              optionDisplayField={"name"}
                            />
                          )}
                        </EditableField>
                      ) : (
                        <div>
                          You have not created any menus to set as default,{" "}
                          <Link
                            href={`/admin/brands/${brand.id}/menus`}
                            className={"link"}
                          >
                            create one.
                          </Link>
                        </div>
                      )}
                    </>
                  </div>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
