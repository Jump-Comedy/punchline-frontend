"use client";
import React from "react";
import { PageNameNew } from "@components/page-name-new";
import useBrand from "@hooks/brand";
import {
  useUpdateBrandSettingMutation,
  useUpdateBrandThemeSettingMutation,
} from "@store/adsSlice";
import { EditableField } from "@components/forms/editable-field";
import { TextInput } from "@components/forms/text-input";
import { useErrorHandler } from "@hooks/error-handler";
import DomainStatus from "@components/domain-status";
import Image from "next/image";
import SingleImageUploadAndDisplay from "@components/linktree/single-image-upload-and-display";
import { SelectInput } from "@components/forms/select-input";
import useMenus from "@hooks/menus";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import GridItem from "@components/grid-item";
import { BRAND_THEME_SETTING_KEYS } from "@store/site-slice";
import BrandThemeColorSettingField from "@components/brand-color-theme-setting-field";

export default function Page({ params }: any) {
  const { brand, refetch } = useBrand(params.brandId);
  const { menus } = useMenus(params.brandId);

  const [updateBrandThemeSetting] = useUpdateBrandThemeSettingMutation();
  const handleUpdateBrandThemeSetting = useErrorHandler(
    async (values) => {
      if (!brand) return;
      await updateBrandThemeSetting({
        value: values.value,
        name: values.name,
        brand_id: brand.id,
      }).unwrap();
      refetch();
    },
    { successMessage: "Updated setting" },
  );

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
      <GridItem label={"Name"}>
        <EditableField
          initialValues={{ value: brand.name, name: "name" }}
          display={brand.name}
          onSave={handleUpdateBrandSetting}
          emptyDisplay={"Add Brand Name"}
        >
          {(props: any) => <TextInput name={"value"} />}
        </EditableField>
      </GridItem>
      <GridItem label={"Domain"}>
        <div className={"flex flex-col md:flex-row items-center gap-x-2"}>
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
      </GridItem>
      <GridItem
        label={"URL Suffix"}
        description={
          <div className={"flex flex-col"}>
            <div className={"text-xs text-gray-500"}>
              URL for your brand if you do not use custom domains
            </div>
            <div className={"text-xs text-gray-500"}>
              jumpcomedy.com/b/{brand.slug}
            </div>
          </div>
        }
      >
        <EditableField
          initialValues={{ value: brand.slug, name: "slug" }}
          display={brand.slug}
          onSave={handleUpdateBrandSetting}
          emptyDisplay={"Add Slug"}
        >
          {(props: any) => <TextInput name={"value"} />}
        </EditableField>
      </GridItem>
      <GridItem label={"Brand Logo"}>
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
            <SingleImageUploadAndDisplay formProps={props} name={"value"} />
          )}
        </EditableField>
      </GridItem>
      <GridItem label={"Active Menu"}>
        <EditableField
          saveMessage={"Successfully updated default menu"}
          valueType={"integer"}
          initialValues={{
            value: brand.default_menu?.id,
            name: "default_menu",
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
      </GridItem>
      <GridItem
        label={"More From"}
        tooltip={
          "This label appears on the event page and links to the brand's main page."
        }
      >
        <EditableField
          initialValues={{
            value: brand.more_from_creator_label,
            name: "more_from_creator_label",
          }}
          display={brand.more_from_creator_label}
          onSave={handleUpdateBrandSetting}
          emptyDisplay={"See more from this creator"}
        >
          {(props: any) => (
            <TextInput label={"More From Label"} name={"value"} />
          )}
        </EditableField>
      </GridItem>
      <BrandThemeColorSettingField
        name={"Site Background Color"}
        settingKey={BRAND_THEME_SETTING_KEYS.site_background_color}
        onSave={handleUpdateBrandThemeSetting}
        themeSettings={brand.theme_settings}
      />
      <BrandThemeColorSettingField
        name={"Site Text Color"}
        settingKey={BRAND_THEME_SETTING_KEYS.site_text_color}
        onSave={handleUpdateBrandThemeSetting}
        themeSettings={brand.theme_settings}
      />
      <BrandThemeColorSettingField
        name={"Card Background Color"}
        settingKey={BRAND_THEME_SETTING_KEYS.card_background_color}
        onSave={handleUpdateBrandThemeSetting}
        themeSettings={brand.theme_settings}
      />
      <BrandThemeColorSettingField
        name={"Event Page Detail Background Color"}
        settingKey={BRAND_THEME_SETTING_KEYS.product_detail_background_color}
        onSave={handleUpdateBrandThemeSetting}
        themeSettings={brand.theme_settings}
      />
      <BrandThemeColorSettingField
        name={"Event Listing Background Color"}
        settingKey={BRAND_THEME_SETTING_KEYS.product_list_background_color}
        onSave={handleUpdateBrandThemeSetting}
        themeSettings={brand.theme_settings}
      />
      <BrandThemeColorSettingField
        name={"Menu Link Color"}
        settingKey={BRAND_THEME_SETTING_KEYS.menu_link_color}
        onSave={handleUpdateBrandThemeSetting}
        themeSettings={brand.theme_settings}
      />
    </div>
  );
}
