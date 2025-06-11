import CopyUrl from "@components/copy-url";
import { FaCopy } from "react-icons/fa";
import GridItem from "@components/grid-item";
import { EditableField } from "@components/forms/editable-field";
import { TextInput } from "@components/forms/text-input";
import SelectVenue from "@components/select-venue";
import { formatAvailableDate } from "@utils/event-display-helpers";
import DatePicker from "react-datepicker";
import ShowMoreLess from "@components/show-more-less";
import * as React from "react";
import { useEffect, useState } from "react";
import VariantForm from "@components/variant-form";
import AddVariant from "@components/add-variant";
import { useAccount } from "@hooks/account";
import { Product, ProductVariant } from "@models/models";
import { FaList, FaSortDown, FaSortUp } from "react-icons/fa6";
import _ from "lodash";
import useUpdateProductAttribute from "@hooks/update-product-attribute";
import ProductThumbnail from "@components/fields/product-thumbnail";
import ProductTitle from "@components/fields/product-title";
import ProductDescription from "@components/fields/product-description";
import ProductStatus from "@components/fields/product-status";
import ProductIsTaxable from "@components/fields/product-is-taxable";
import ProductCreatedBy from "@components/fields/product-created-by";
import ProductAddToCartMessage from "@components/fields/product-add-to-cart-message";
import ProductOrderEmailMessage from "@components/fields/product-order-email-message";
import ProductHandle from "@components/fields/product-handle";
import PageSectionHeader from "@components/page-section-header";
import ProductCategories from "@components/fields/product-categories";
import ProductFeaturedProducts from "@components/fields/product-featured-products";
import ProductOnSaleNotificationEmailMessage from "@components/fields/product-on-sale-notification-email-message";
import { isUtcShowtimeInFuture } from "@jumpcomedy/utils";
import ProductBrand from "@components/fields/product-brand";
import EditableToggleField from "@components/forms/editable-toggle-field";
import ProductContentBlocks from "@components/fields/product-content-blocks";
import { getVariantShowtimeOnly } from "@components/variant-info";
import useLiveViewUrl from "@hooks/create-liveview-url";

export default function EventEdit({
  product,
  onSave,
}: {
  product: Product;
  onSave: () => void;
}) {
  const MINIMUM_SHOWS_FOR_SHOW_OLDER_BUTTON_TO_BE_VISIBLE = 3;
  const [showAddVariantForm, setShowAddVariantForm] = useState(false);
  const { createLiveViewUrl } = useLiveViewUrl();
  const [showMore, setShowMore] = useState(false);
  const [popupShowList, setPopupShowList] = useState<ProductVariant[]>([]);
  const [showPopupShowList, setShowPopupShowList] = useState(false);
  const [variantSortDirection, setVariantSortDirection] = useState<
    "asc" | "desc"
  >("asc");
  const [showToggleShowsInPastOption, setShowToggleShowsInPastOption] =
    useState<boolean>();
  const [showOlderShows, setShowOlderShows] = useState(false);
  const { account } = useAccount();

  const { updateProductAttribute: handleAttributeSave } =
    useUpdateProductAttribute({
      product_id: product.id,
      onSave,
    });

  useEffect(() => {
    if (!product || showToggleShowsInPastOption !== undefined) return;
    const result =
      product.variants.length >=
        MINIMUM_SHOWS_FOR_SHOW_OLDER_BUTTON_TO_BE_VISIBLE &&
      product.variants.filter(
        (v) => v.startsAtUtc && !isUtcShowtimeInFuture(v.startsAtUtc),
      ).length !== 0 &&
      product.variants.length > 0;
    setShowToggleShowsInPastOption(result);

    const futureShows = product.variants.filter(
      (v) => v.startsAtUtc && isUtcShowtimeInFuture(v.startsAtUtc),
    );
    if (futureShows.length > 4) {
      setPopupShowList(_.orderBy(futureShows, "startsAt"));
    }
  }, [product]);

  if (!product || !account || showToggleShowsInPastOption === undefined)
    return <>Loading...</>;
  return (
    <div>
      <PageSectionHeader title={"Basic Event Info"}>
        <CopyUrl path={`/e/${product.handle}`}>
          <div className="btn btn-accent btn-xs">
            <FaCopy />
            Copy URL / QR Code
          </div>
        </CopyUrl>
      </PageSectionHeader>
      <ProductStatus product={product} onSave={onSave} />
      <ProductThumbnail product={product} onSave={onSave} />
      <GridItem
        label={"Additional Images"}
        tooltip={
          "In addition to the main poster, you can add multiple images to the event. These will be shown on the event page."
        }
      >
        <div className="flex items-center gap-x-2">
          <div>
            <img
              className="h-8"
              src="https://cdn-icons-png.flaticon.com/512/10786/10786066.png"
            />
          </div>
          <div>
            <a
              className="link"
              href={createLiveViewUrl(
                `/live/admin/products/${product.id}/images`,
              )}
            >
              Add multiple images
            </a>
            .
          </div>
        </div>
      </GridItem>
      <ProductTitle product={product} onSave={onSave} />
      <ProductDescription product={product} onSave={onSave} />
      <ProductContentBlocks product={product} onSave={onSave} />
      <GridItem label={"Venue"}>
        <EditableField
          initialValues={{
            name: "place",
          }}
          onSave={handleAttributeSave}
          display={product.venue.name}
        >
          {(props: any) => (
            <div className={"w-64"}>
              <SelectVenue
                place_id={product.venue?.id}
                place_name={product.venue?.name}
                is_virtual={props.values.is_virtual}
                onVirtualChange={(virtual) => {}}
                onPlaceIdChange={(place_id) =>
                  props.setFieldValue("value", place_id)
                }
              />
            </div>
          )}
        </EditableField>
      </GridItem>
      <div>
        {showMore && (
          <div>
            <ProductBrand product={product} onSave={onSave} />
            <ProductHandle product={product} onSave={onSave} />
            <ProductCategories
              hide_if_only_one={true}
              categories={product.categories}
              saveHandler={handleAttributeSave}
            />
            <ProductIsTaxable product={product} onSave={onSave} />
            <ProductCreatedBy
              product={product}
              users={account.users}
              onSave={onSave}
            />
            <ProductAddToCartMessage product={product} onSave={onSave} />
            <GridItem
              label={"External Order Link"}
              tooltip={
                "Sometimes you want a show to be on Jump but are selling it elsewhere. Specifying a link will give the customer the option to go to that page from the Jump event page."
              }
            >
              <EditableField
                initialValues={{
                  name: "external_order_url",
                  value: product.externalOrderUrl,
                }}
                onSave={handleAttributeSave}
                display={product.externalOrderUrl}
                emptyDisplay={"None, this event is sold on Jump."}
              >
                {(props: any) => (
                  <TextInput name="value" label={"External Order Link"} />
                )}
              </EditableField>
            </GridItem>
            <GridItem
              label={"Embed Widget Message (Only for Widgets)"}
              tooltip={
                "This is shown in some widgets when inventory is low. It not specified, the default message of 'Low Inventory' is shown."
              }
            >
              <EditableField
                initialValues={{
                  name: "low_inventory_message",
                  value: product.lowInventoryMessage,
                }}
                onSave={handleAttributeSave}
                display={product.lowInventoryMessage}
                emptyDisplay={"None"}
              >
                {(props: any) => (
                  <TextInput name="value" label={"Low Stock Message"} />
                )}
              </EditableField>
            </GridItem>
            <ProductOrderEmailMessage product={product} onSave={onSave} />
            <ProductFeaturedProducts product={product} onSave={onSave} />
            <GridItem
              label={"Event On-Sale Date"}
              tooltip={
                "If specified, the event remains published but cannot be purchased. Instead, a form is shown to the user where they can enter their email to get notified when the event does go on sale."
              }
            >
              <EditableField
                initialValues={{
                  name: "available_at",
                  value: product.availableAt,
                }}
                onSave={handleAttributeSave}
                display={
                  <div className={"text-sm"}>
                    {product.availableAt
                      ? `Sale starts on ${formatAvailableDate(product)}`
                      : "On sale when published"}
                  </div>
                }
                emptyDisplay={"Add 'Add to Cart' Message"}
              >
                {(props: any) => (
                  <div className={"flex flex-col"}>
                    <div className={"label"}>
                      <span className={"label-text"}>
                        Date when event will go on sale. Until then a
                        &quot;Notify Me&quot; option is presented.
                      </span>
                    </div>
                    <DatePicker
                      selected={
                        props.values.value ? new Date(props.values.value) : null
                      }
                      showTimeSelect
                      autoComplete="off"
                      dateFormat={"MMM d, yyyy h:mm a"}
                      className={"input input-bordered"}
                      name={`availableAt`}
                      onChange={(date: any) => {
                        props.setFieldValue(`value`, date);
                      }}
                    />
                  </div>
                )}
              </EditableField>
            </GridItem>
            {product.availableAt && (
              <>
                <ProductOnSaleNotificationEmailMessage
                  product={product}
                  onSave={onSave}
                />
                <GridItem
                  label={"Pre-Sale Code"}
                  tooltip={
                    "When available date is set, allows customers to still purchase using this code."
                  }
                >
                  <EditableField
                    initialValues={{
                      name: "pre_sale_code",
                      value: product.pre_sale_code,
                    }}
                    onSave={handleAttributeSave}
                    display={product.pre_sale_code}
                    emptyDisplay={"No pre-sale code specified."}
                  >
                    {(props: any) => (
                      <TextInput name="value" label={"Pre-Sale Code"} />
                    )}
                  </EditableField>
                </GridItem>
              </>
            )}
            <GridItem
              label={"Don't Tell Style Show"}
              tooltip={
                "This is for Don't Tell-style shows where venue is not revealed at any point and you must send an email to customer telling them where the show is (you can use Jump's email feature to do this)"
              }
            >
              <EditableToggleField
                defaultChecked={product.is_venue_hidden}
                offValue={false}
                onValue={true}
                onText={`Venue will not shown be to the customer at any point`}
                offText={`Venue is shown to the customer`}
                onSave={async (value: string) => {
                  await handleAttributeSave({
                    name: "is_venue_hidden",
                    value,
                  });
                }}
              />
            </GridItem>
            <GridItem
              label={"Show Venue on Event Page?"}
              tooltip={
                "Turn this off if you don't want the venue to be visible on event page (it's available to customer only after they purchase)"
              }
            >
              <EditableToggleField
                defaultChecked={product.is_venue_visible_on_event_page}
                offValue={false}
                onValue={true}
                onText={`Venue is currently shown on the event page`}
                offText={`Venue is currently being hidden on the event page`}
                onSave={async (value: string) => {
                  await handleAttributeSave({
                    name: "is_venue_visible_on_event_page",
                    value,
                  });
                }}
              />
            </GridItem>
            <GridItem
              label={"Reviews Enabled"}
              tooltip={
                "Control whether the customer is asked for a review after the show"
              }
            >
              <EditableToggleField
                defaultChecked={product.is_review_enabled}
                offValue={false}
                onValue={true}
                onText={`An email asking for a review will be sent to customer`}
                offText={`Customer reviews are disabled`}
                onSave={async (value: string) => {
                  await handleAttributeSave({
                    name: "is_review_enabled",
                    value,
                  });
                }}
              />
            </GridItem>
          </div>
        )}
      </div>
      <ShowMoreLess
        is_more={showMore}
        onChange={() => setShowMore(!showMore)}
      />
      <PageSectionHeader title={"Show Info"}>
        <div className={"flex gap-x-2 items-center"}>
          {popupShowList.length !== 0 && (
            <button onClick={() => setShowPopupShowList(true)}>
              <FaList />
            </button>
          )}
          {showToggleShowsInPastOption && (
            <div className={"flex gap-x-2 items-center"}>
              <div className={"text-xs"}>See Older Shows</div>
              <input
                onChange={(e) => setShowOlderShows(e.target.checked)}
                type={"checkbox"}
                className={"toggle toggle-success"}
              />
            </div>
          )}
          {product.variants.length > 1 && (
            <button
              onClick={() =>
                setVariantSortDirection((d) => (d === "asc" ? "desc" : "asc"))
              }
            >
              {variantSortDirection === "asc" ? <FaSortUp /> : <FaSortDown />}
            </button>
          )}

          <button
            className={"btn btn-sm btn-accent"}
            onClick={() => setShowAddVariantForm(true)}
          >
            Add Showtime
          </button>
        </div>
      </PageSectionHeader>
      <div>
        <div className={"flex flex-col gap-4"}>
          {_.orderBy(
            product.variants,
            ["startsAt"],
            [variantSortDirection],
          ).map((v) => (
            <React.Fragment key={v.id}>
              {(isUtcShowtimeInFuture(v.startsAtUtc) ||
                showOlderShows ||
                product.variants.length <
                  MINIMUM_SHOWS_FOR_SHOW_OLDER_BUTTON_TO_BE_VISIBLE) && (
                <>
                  <a id={`variant-${v.id}`}></a>
                  <VariantForm
                    showDeleteOption={product.variants.length > 1}
                    isTaxable={product.isTaxable}
                    product={product}
                    variant={v}
                    onSave={() => onSave()}
                  />
                </>
              )}
            </React.Fragment>
          ))}
        </div>
        {showAddVariantForm && (
          <AddVariant
            onSuccess={(variant) => {
              onSave();
              setShowAddVariantForm(false);
              window.location.href = `#show-${variant.id}`;
            }}
            onClose={() => setShowAddVariantForm(false)}
            productId={product.id}
          />
        )}
        {showPopupShowList && (
          <div className={"modal modal-open"}>
            <div className={"modal-box"}>
              <h3 className={"text-md font-bold mb-4"}>
                Select Show to Scroll To
              </h3>
              <table className={"table table-xs"}>
                {popupShowList.map((v) => (
                  <tr key={`${v.id}-popup`}>
                    <td>
                      <a
                        className={"link"}
                        href={`#variant-${v.id}`}
                        onClick={() => {
                          setShowPopupShowList(false);
                        }}
                      >
                        {getVariantShowtimeOnly(v)}
                      </a>
                    </td>
                  </tr>
                ))}
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
