"use client";
import React, { use } from "react";
import { PageNameNew } from "@components/page-name-new";
import useBrand from "@hooks/brand";
import { useUpdateBrandThemeSettingMutation } from "@store/adsSlice";
import { EditableField } from "@components/forms/editable-field";
import { TextInput } from "@components/forms/text-input";
import { useErrorHandler } from "@hooks/error-handler";
import DomainStatus from "@components/domain-status";
import Image from "next/image";
import SingleImageUploadAndDisplay from "@components/linktree/single-image-upload-and-display";
import useMenus from "@hooks/menus";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import GridItem from "@components/grid-item";
import { BRAND_THEME_SETTING_KEYS } from "@store/site-slice";
import BrandThemeColorSettingField from "@components/brand-color-theme-setting-field";
import GridHeader from "@components/grid-header";
import { FaExternalLinkAlt } from "react-icons/fa";
import useUpdateBrandSetting from "@hooks/update-brand-setting";
import EditableToggleField from "@components/forms/editable-toggle-field";
import Picture from "@components/fields/picture";
import BrandBooleanSettingField from "@components/brand-boolean-setting-field";
import BrandTextSettingField from "@components/brand-text-setting-field";
import usePlatformUrl from "@hooks/platform-url";

export default function Page(props0: any) {
  const params = use(props0.params);
  const { brand, refetch } = useBrand(params.brandId);
  const { menus } = useMenus(params.brandId);
  const { makeUrl } = usePlatformUrl();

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

  const { updateBrandSetting: handleUpdateBrandSetting } =
    useUpdateBrandSetting({
      brand_id: Number(params.brandId),
      onSave: () => refetch(),
    });
  if (!brand || !menus || !makeUrl) return <div>Loading...</div>;

  return (
    <div>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink href={"/admin/brands"} text={"Manage Brands"} />
        <BreadcrumbsLastItem text={`Manage Settings for ${brand.name}`} />
      </BreadcrumbsWrapper>
      <PageNameNew title={"Brand Settings"} />
      <GridHeader title={"Basic Brand Settings"} />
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
      <GridItem
        tooltip={"URL for your brand"}
        label={"URL Suffix"}
      >
        <EditableField
          initialValues={{ value: brand.slug, name: "slug" }}
          display={
            <div className={"flex gap-x-2 items-center"}>
              <div>jumpcomedy.com/b/{brand.slug}</div>
              <div>
                <a target="_blank" href={makeUrl(`/b/${brand.slug}`)}>
                  <FaExternalLinkAlt />
                </a>
              </div>
            </div>
          }
          onSave={handleUpdateBrandSetting}
        >
          {(props: any) => (
            <div>
              <TextInput name={"value"} />
            </div>
          )}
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
                <div className="w-32 h-auto">
                  <Image
                    alt={"Logo"}
                    src={brand.thumbnail}
                    width={0}
                    height={0}
                    sizes="150vw"
                    style={{ width: "100%", height: "auto" }} // optional
                  />
                </div>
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
      <GridItem
        label={"Brand Share Thumbnail"}
        bottom_border={false}
        tooltip={
          "This gets shown when a link to your brand's page is shared in Instagram, WhatsApp, iMessage chats etc."
        }
      >
        <EditableField
          initialValues={{
            value: brand.share_thumbnail,
            name: "share_thumbnail",
          }}
          display={
            <>
              {brand.share_thumbnail ? (
                <div className="w-32 h-auto">
                  <Image
                    alt={"Logo"}
                    src={brand.share_thumbnail}
                    width={0}
                    height={0}
                    sizes="150vw"
                    style={{ width: "100%", height: "auto" }} // optional
                  />
                </div>
              ) : (
                "Add Share Thumbnail"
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
      <GridHeader title={"Email Settings"} />
      <GridItem
        label={"Email Sender Name"}
        tooltip={
          "This appears in the customer's inbox when receiving emails from you."
        }
      >
        <EditableField
          initialValues={{
            value: brand.sender_name,
            name: "sender_name",
          }}
          display={brand.sender_name}
          onSave={handleUpdateBrandSetting}
          emptyDisplay={"Jump Comedy"}
        >
          {(props: any) => <TextInput label={"Sender Name"} name={"value"} />}
        </EditableField>
      </GridItem>
      <GridItem
        bottom_border={false}
        label={"Reply To Email"}
        tooltip={
          "This is the email that customer queries go to (e.g., when replying to a marketing emails, review emails). This can be overridden for email campaigns when creating email campaigns."
        }
      >
        <EditableField
          initialValues={{
            value: brand.reply_to_email,
            name: "reply_to_email",
          }}
          display={brand.reply_to_email}
          onSave={handleUpdateBrandSetting}
          emptyDisplay={"info@mycomedytickets.com"}
        >
          {(props: any) => (
            <TextInput label={"Reply To Email"} name={"value"} />
          )}
        </EditableField>
      </GridItem>
      <GridHeader title={"Web Settings"} />
      <GridItem
        label={"Enable Show More from Creator"}
        tooltip={
          "Shows a configurable text which links to your brand's main page"
        }
      >
        <EditableToggleField
          defaultChecked={brand.is_show_more_from_creator_enabled}
          offValue={false}
          onValue={true}
          onText={"Show more link is shown on the event page"}
          offText={"Show more link is not shown on the event page"}
          onSave={async (value: string) => {
            await handleUpdateBrandSetting({
              name: "is_show_more_from_creator_enabled",
              value,
            });
          }}
        />
      </GridItem>
      <GridItem
        bottom_border={false}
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
      <GridItem
        label={"Show Map on Event Page"}
        tooltip={
          "When turned off, the address and a link to Google Maps is shown on the event page. When on, we embed the Google Maps widget on the event page. "
        }
      >
        <EditableToggleField
          defaultChecked={brand.is_map_shown_on_event_page}
          offValue={false}
          onValue={true}
          onText={
            "In addition to the venue address, a Google Maps widget is currently being shown on the page."
          }
          offText={
            "The venue address is shown on the page with a link to Google Maps. Turn this on to show the full map."
          }
          onSave={async (value: string) => {
            await handleUpdateBrandSetting({
              name: "is_map_shown_on_event_page",
              value,
            });
          }}
        />
      </GridItem>
      <GridItem
        label={"Logo Link URL"}
        tooltip={
          "Where should clicking on the link take you? By default it takes you to the home page of the site."
        }
      >
        <EditableField
          initialValues={{
            value: brand.logo_link_url,
            name: "logo_link_url",
          }}
          display={brand.logo_link_url}
          onSave={handleUpdateBrandSetting}
        >
          {(props: any) => <TextInput label={"Logo Link URL"} name={"value"} />}
        </EditableField>
      </GridItem>
      <GridItem
        label={"In Stock Label"}
        tooltip={
          "Label shown next to an item when stock is available and not below any low stock indicator"
        }
      >
        <EditableField
          initialValues={{
            value: brand.in_stock_label,
            name: "in_stock_label",
          }}
          display={brand.in_stock_label}
          onSave={handleUpdateBrandSetting}
          emptyDisplay={"In stock"}
        >
          {(props: any) => (
            <TextInput label={"In Stock Message"} name={"value"} />
          )}
        </EditableField>
      </GridItem>
      <GridItem
        label={"Default Add to Cart Quantity"}
        tooltip={"Default add to cart quantity shown in dropdown"}
      >
        <EditableField
          valueType={"integer"}
          initialValues={{
            value: brand.default_add_to_cart_quantity,
            name: "default_add_to_cart_quantity",
          }}
          display={brand.default_add_to_cart_quantity}
          onSave={handleUpdateBrandSetting}
          emptyDisplay={"2"}
        >
          {(props: any) => (
            <TextInput label={"Default Add to Cart Quantity"} name={"value"} />
          )}
        </EditableField>
      </GridItem>
      <GridItem
        label={"Default Low Inventory Warning Threshold"}
        tooltip={"Default add to cart quantity shown in dropdown"}
      >
        <EditableField
          valueType={"integer"}
          initialValues={{
            value: brand.default_low_inventory_warning_threshold,
            name: "default_low_inventory_warning_threshold",
          }}
          display={brand.default_low_inventory_warning_threshold}
          onSave={handleUpdateBrandSetting}
        >
          {(props: any) => (
            <TextInput label={"Default Low Inventory Warning Threshold"} name={"value"} />
          )}
        </EditableField>
      </GridItem>
      <GridItem
        label={"Max Add to Cart Quantity"}
        tooltip={"The maximum number of items that can be added to cart"}
      >
        <EditableField
          valueType={"integer"}
          initialValues={{
            value: brand.max_add_to_cart_quantity,
            name: "max_add_to_cart_quantity",
          }}
          display={brand.max_add_to_cart_quantity}
          onSave={handleUpdateBrandSetting}
          emptyDisplay={"No limit"}
        >
          {(props: any) => (
            <TextInput label={"Max Add to Cart Quantity"} name={"value"} />
          )}
        </EditableField>
      </GridItem>
      <GridItem
        label={"Terms of Service"}
        tooltip={"Show a terms of service checkbox on checkout"}
      >
        <EditableToggleField
          defaultChecked={brand.is_terms_of_service_enabled}
          offValue={false}
          onValue={true}
          onText={"Terms of Service must be agreed to on checkout"}
          offText={"Terms of service are NOT shown on checkout"}
          onSave={async (value: string) => {
            await handleUpdateBrandSetting({
              name: "is_terms_of_service_enabled",
              value,
            });
          }}
        />
      </GridItem>
      <GridHeader title={"Website Color Settings"}>
        {brand.domain && (
          <a
            className={"btn btn-accent btn-xs"}
            href={`https://${process.env.NEXT_PUBLIC_ROOT_DOMAIN}/b/${brand.slug}`}
            target={"_blank"}
          >
            View Site
          </a>
        )}
      </GridHeader>

      <BrandThemeColorSettingField
        name={"Site Background Color"}
        settingKey={BRAND_THEME_SETTING_KEYS.site_background_color}
        onSave={handleUpdateBrandThemeSetting}
        themeSettings={brand.theme_settings}
      />
      <Picture
        onRemove={() =>
          handleUpdateBrandThemeSetting({
            name: "site_background_image",
            value: "",
            brand_id: brand.id,
          })
        }
        label={"Site Background Image"}
        value={brand.theme_settings.site_background_image}
        onSave={(url) =>
          handleUpdateBrandThemeSetting({
            name: "site_background_image",
            value: url,
            brand_id: brand.id,
          })
        }
      />
      <Picture
        onRemove={() =>
          handleUpdateBrandThemeSetting({
            name: "site_favicon_image",
            value: "",
            brand_id: brand.id,
          })
        }
        label={"Site Favicon Image"}
        value={brand.theme_settings.site_favicon_image}
        onSave={(url) =>
          handleUpdateBrandThemeSetting({
            name: "site_favicon_image",
            value: url,
            brand_id: brand.id,
          })
        }
      />
      <BrandThemeColorSettingField
        name={"Site Text Color"}
        settingKey={BRAND_THEME_SETTING_KEYS.site_text_color}
        onSave={handleUpdateBrandThemeSetting}
        themeSettings={brand.theme_settings}
      />
      <BrandThemeColorSettingField
        name={"Content Area Background Color"}
        settingKey={BRAND_THEME_SETTING_KEYS.content_area_background_color}
        onSave={handleUpdateBrandThemeSetting}
        themeSettings={brand.theme_settings}
      />
      <BrandThemeColorSettingField
        name={"Header and Footer Background Color"}
        settingKey={BRAND_THEME_SETTING_KEYS.header_background_color}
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
        name={"Card Text Color"}
        settingKey={BRAND_THEME_SETTING_KEYS.card_text_color}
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
        name={"Event Page Detail Text Color"}
        settingKey={BRAND_THEME_SETTING_KEYS.product_detail_text_color}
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
      <BrandThemeColorSettingField
        name={"Price Box Background Color"}
        settingKey={BRAND_THEME_SETTING_KEYS.price_box_background_color}
        onSave={handleUpdateBrandThemeSetting}
        themeSettings={brand.theme_settings}
      />
      <BrandThemeColorSettingField
        name={"Price Box Price Color"}
        settingKey={BRAND_THEME_SETTING_KEYS.price_box_price_text_color}
        onSave={handleUpdateBrandThemeSetting}
        themeSettings={brand.theme_settings}
      />
      <BrandThemeColorSettingField
        name={"Price Box Title Color"}
        settingKey={BRAND_THEME_SETTING_KEYS.price_box_title_text_color}
        onSave={handleUpdateBrandThemeSetting}
        themeSettings={brand.theme_settings}
      />
      <BrandThemeColorSettingField
        name={"Price Box Showtime Color"}
        settingKey={BRAND_THEME_SETTING_KEYS.price_box_showtime_text_color}
        onSave={handleUpdateBrandThemeSetting}
        themeSettings={brand.theme_settings}
      />
      <BrandThemeColorSettingField
        name={"Price Box Selected Border Color"}
        settingKey={BRAND_THEME_SETTING_KEYS.price_box_selected_border_color}
        onSave={handleUpdateBrandThemeSetting}
        themeSettings={brand.theme_settings}
      />
      <BrandTextSettingField
        brand_id={brand.id}
        name={"Event Showtimes Options Label"}
        onSave={() => refetch()}
        settingKey={BRAND_THEME_SETTING_KEYS.event_showtimes_options_label}
        themeSettings={brand.theme_settings}
      />
      <BrandThemeColorSettingField
        name={"Primary Button Background Color"}
        settingKey={BRAND_THEME_SETTING_KEYS.primary_button_background_color}
        onSave={handleUpdateBrandThemeSetting}
        themeSettings={brand.theme_settings}
      />
      <BrandThemeColorSettingField
        name={"Primary Button Text Color"}
        settingKey={BRAND_THEME_SETTING_KEYS.primary_button_text_color}
        onSave={handleUpdateBrandThemeSetting}
        themeSettings={brand.theme_settings}
      />
      <BrandThemeColorSettingField
        name={"Secondary Button Background Color"}
        settingKey={BRAND_THEME_SETTING_KEYS.secondary_button_background_color}
        onSave={handleUpdateBrandThemeSetting}
        themeSettings={brand.theme_settings}
      />
      <BrandThemeColorSettingField
        name={"Secondary Button Text Color"}
        settingKey={BRAND_THEME_SETTING_KEYS.secondary_button_text_color}
        onSave={handleUpdateBrandThemeSetting}
        themeSettings={brand.theme_settings}
      />
      <BrandThemeColorSettingField
        name={"Event Location Background Color"}
        settingKey={BRAND_THEME_SETTING_KEYS.event_location_background_color}
        onSave={handleUpdateBrandThemeSetting}
        themeSettings={brand.theme_settings}
      />
      <BrandThemeColorSettingField
        name={"Event Location Text Color"}
        settingKey={BRAND_THEME_SETTING_KEYS.event_location_text_color}
        onSave={handleUpdateBrandThemeSetting}
        themeSettings={brand.theme_settings}
      />
      <BrandThemeColorSettingField
        name={"In Stock Icon Color"}
        settingKey={BRAND_THEME_SETTING_KEYS.in_stock_icon_color}
        onSave={handleUpdateBrandThemeSetting}
        themeSettings={brand.theme_settings}
      />
      <BrandThemeColorSettingField
        name={"Stock Indicator Text Color"}
        settingKey={BRAND_THEME_SETTING_KEYS.stock_indicator_text_color}
        onSave={handleUpdateBrandThemeSetting}
        themeSettings={brand.theme_settings}
      />
      <BrandBooleanSettingField
        name={"Show Login Button?"}
        brand_id={brand.id}
        settingKey={BRAND_THEME_SETTING_KEYS.show_login_button}
        onSave={() => refetch()}
        themeSettings={brand.theme_settings}
      />
      <BrandBooleanSettingField
        name={"Show Add to Cart & Keep Shopping Button?"}
        brand_id={brand.id}
        settingKey={
          BRAND_THEME_SETTING_KEYS.show_add_to_cart_and_keep_shopping_button
        }
        onSave={() => refetch()}
        themeSettings={brand.theme_settings}
      />
      <BrandBooleanSettingField
        name={"Show Find Pass Message on Find my Tickets page?"}
        brand_id={brand.id}
        settingKey={
          BRAND_THEME_SETTING_KEYS.show_manage_pass_message_on_find_my_tickets_page
        }
        onSave={() => refetch()}
        themeSettings={brand.theme_settings}
      />
      <BrandBooleanSettingField
        name={"Show Event Location with Thumbnail?"}
        brand_id={brand.id}
        settingKey={BRAND_THEME_SETTING_KEYS.show_event_location_with_thumbnail}
        onSave={() => refetch()}
        themeSettings={brand.theme_settings}
      />
      <BrandBooleanSettingField
        name={"Show See More Events from Venue Link"}
        brand_id={brand.id}
        settingKey={
          BRAND_THEME_SETTING_KEYS.show_see_more_events_from_venue_link
        }
        onSave={() => refetch()}
        themeSettings={brand.theme_settings}
      />
      <BrandTextSettingField
        name={"Find My Tickets Label"}
        brand_id={brand.id}
        settingKey={BRAND_THEME_SETTING_KEYS.find_my_tickets_label}
        onSave={() => refetch()}
        themeSettings={brand.theme_settings}
      />
      <BrandTextSettingField
        name={"Find My Tickets - Not Found Message"}
        brand_id={brand.id}
        settingKey={BRAND_THEME_SETTING_KEYS.find_my_tickets_not_found_message}
        onSave={() => refetch()}
        themeSettings={brand.theme_settings}
      />
      <BrandTextSettingField
        brand_id={brand.id}
        name={"Order Placed Thank You Headline"}
        onSave={() => refetch()}
        settingKey={BRAND_THEME_SETTING_KEYS.order_placed_thank_you_headline}
        themeSettings={brand.theme_settings}
      />
      <Picture
        onRemove={() =>
          handleUpdateBrandThemeSetting({
            name: "ticket_image",
            value: "",
            brand_id: brand.id,
          })
        }
        label={"Ticket Image"}
        value={brand.theme_settings.ticket_image}
        onSave={(url) =>
          handleUpdateBrandThemeSetting({
            name: "ticket_image",
            value: url,
            brand_id: brand.id,
          })
        }
      />
    </div>
  );
}
