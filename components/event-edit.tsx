import CopyUrl from "@components/copy-url";
import { FaCopy } from "react-icons/fa";
import GridItem from "@components/grid-item";
import { EditableField } from "@components/forms/editable-field";
import Image from "next/image";
import SingleImageUploadAndDisplay from "@components/linktree/single-image-upload-and-display";
import toast from "react-hot-toast";
import { TextInput } from "@components/forms/text-input";
import TiptapEditor from "@components/tiptap-editor";
import EditableToggleField from "@components/forms/editable-toggle-field";
import SelectVenue from "@components/select-venue";
import { CheckboxInput } from "@components/forms/checkbox-input";
import { SelectInput } from "@components/forms/select-input";
import { formatAvailableDate } from "@utils/event-display-helpers";
import DatePicker from "react-datepicker";
import ShowMoreLess from "@components/show-more-less";
import * as React from "react";
import { useEffect, useState } from "react";
import { isUtcShowtimeInFuture } from "@components/variant-info";
import VariantForm from "@components/variant-form";
import AddVariant from "@components/add-variant";
import useProductCategories from "@hooks/product-categories";
import { useUpdateProductAttributeMutation } from "@store/apiSlice";
import { useAccount } from "@hooks/account";
import { useErrorHandler } from "@hooks/error-handler";
import { Product } from "@models/models";
import { FaSortDown, FaSortUp } from "react-icons/fa6";
import _ from "lodash";
import { PAYMENT_STRATEGIES } from "@utils/reference";
import useBrands from "@hooks/brands";
function getPaymentStrategyDisplay(code: string) {
  if (code === "instant-payments") {
    return "Every order is immediately paid out to your Stripe account";
  } else if (code === "skip-destination-account") {
    return "A one-time payment to your Stripe is made 2-3 days after showtime";
  } else if (code === "interac-email-money-transfer") {
    return "A one-time Interac Email Money Transfer is made 2-3 days after showtime";
  } else if (code === "hold") {
    return "Manual arrangements will be made to pay you out";
  } else {
    return "Unknown payment strategy";
  }
}
export default function EventEdit({
  product,
  onSave,
}: {
  product: Product;
  onSave: () => void;
}) {
  const { brands } = useBrands();
  const { productCategories } = useProductCategories();
  const [updateProductAttribute] = useUpdateProductAttributeMutation();
  const [showAddVariantForm, setShowAddVariantForm] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const [variantSortDirection, setVariantSortDirection] = useState<
    "asc" | "desc"
  >("asc");
  const [showToggleShowsInPastOption, setShowToggleShowsInPastOption] =
    useState<boolean>();
  const [showOlderShows, setShowOlderShows] = useState(false);
  const { account } = useAccount();

  const handleAttributeSave = useErrorHandler(
    async (values: { name: string; value: string }) => {
      await updateProductAttribute({
        product_id: product.id,
        ...values,
      }).unwrap();
      onSave();
    },
    { successMessage: "Saved successfully" },
  );

  useEffect(() => {
    if (!product || showToggleShowsInPastOption !== undefined) return;
    const result =
      product.variants.filter(
        (v) => v.startsAtUtc && !isUtcShowtimeInFuture(v.startsAtUtc),
      ).length !== 0 && product.variants.length > 0;
    setShowToggleShowsInPastOption(result);
  }, [product]);

  if (
    !product ||
    !account ||
    !brands ||
    !productCategories ||
    showToggleShowsInPastOption === undefined
  )
    return <>Loading...</>;
  return (
    <div>
      <div className={"flex justify-between  bg-gray-200 p-2 rounded mb-2"}>
        <h2 className={"text-xl font-bold"}>Basic Event Info</h2>
        <div className={"flex gap-x-2 items-center"}>
          <div>
            <CopyUrl path={`/e/${product.handle}`}>
              <div className="btn btn-accent btn-xs">
                <FaCopy />
                Copy URL / QR Code
              </div>
            </CopyUrl>
          </div>
        </div>
      </div>
      <GridItem label={"Poster"}>
        <EditableField
          initialValues={{
            name: "thumbnail",
            value: product.thumbnail,
            thumbnail: product.thumbnail,
          }}
          onSave={handleAttributeSave}
          display={
            <div className="avatar">
              <div className="w-16 rounded">
                <Image
                  height={200}
                  width={200}
                  src={product.thumbnail as string}
                  alt={product.title}
                />
              </div>
            </div>
          }
        >
          {(props: any) => (
            <div>
              <SingleImageUploadAndDisplay
                formProps={props}
                validateSquare={true}
                instructions={
                  <div className={"text-xs text-gray-500"}>
                    <span className={"font-bold"}>Must be square</span> and at
                    least 400 pixels in width and height
                  </div>
                }
                layout={"vertical"}
                onValidationFailed={(e: any) => {
                  toast.error(e.message);
                }}
                onSuccessfulUpload={async (thumbnail: string) => {
                  if (thumbnail) {
                    props.setFieldValue("value", thumbnail);
                  }
                }}
              />
            </div>
          )}
        </EditableField>
      </GridItem>
      <GridItem label={"Title"}>
        <EditableField
          initialValues={{ name: "title", value: product.title }}
          onSave={handleAttributeSave}
          display={product.title}
        >
          {(props: any) => (
            <TextInput label="Event Title" name="value" type="text" />
          )}
        </EditableField>
      </GridItem>
      <GridItem label={"Description"}>
        <EditableField
          initialValues={{
            name: "description",
            value: product.description,
          }}
          onSave={handleAttributeSave}
          display={
            <div
              dangerouslySetInnerHTML={{
                __html: product.description
                  ? product.description.length >= 500
                    ? `${product.description.substring(0, 500)}...`
                    : product.description
                  : "",
              }}
            ></div>
          }
        >
          {(props: any) => (
            <TiptapEditor
              onUpdate={(html: string) => {
                props.setFieldValue("value", html);
              }}
              content={product.description as string}
            />
          )}
        </EditableField>
      </GridItem>
      <GridItem label={"Status"}>
        <EditableToggleField
          defaultChecked={product.status === "published"}
          offValue={"draft"}
          onValue={"published"}
          onText={"Event is published"}
          offText={"Event is in draft"}
          onSave={async (value: string) => {
            await handleAttributeSave({ name: "status", value });
          }}
        />
      </GridItem>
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
            {brands.length > 1 && (
              <GridItem
                label={"Brand"}
                tooltip={"The brand this event is assigned to. "}
              >
                <EditableField
                  initialValues={{
                    name: "brand",
                    value: product.brand?.id,
                  }}
                  emptyDisplay={"No Brand Assigned"}
                  onSave={handleAttributeSave}
                  display={product.brand?.name}
                >
                  {(props: any) => (
                    <SelectInput
                      label="Brand"
                      name="value"
                      optionDisplayField="name"
                      optionValueField="id"
                      defaultDisplay="Select a Brand"
                      options={brands}
                    />
                  )}
                </EditableField>
              </GridItem>
            )}
            <GridItem
              label={"Payout"}
              tooltip={
                "You can choose between receiving automatic payments to your Stripe account at the time of order being placed, or receiving the funds after the event is over in a one-time payment. There is a very small fee (0.25%) if you choose one-time payment at the end. This setting cannot be changed once the first order has been received."
              }
            >
              <EditableField
                initialValues={{
                  name: "payment_strategy",
                  value: product.paymentStrategy,
                }}
                onSave={handleAttributeSave}
                display={
                  <div>
                    {getPaymentStrategyDisplay(product.paymentStrategy)}
                  </div>
                }
              >
                {(props: any) => (
                  <SelectInput
                    label="How do you want to get paid?"
                    disabled={product.orderCount !== 0}
                    name="value"
                    optionDisplayField="name"
                    optionValueField="id"
                    defaultDisplay="Select an option"
                    options={PAYMENT_STRATEGIES}
                  />
                )}
              </EditableField>
            </GridItem>
            <GridItem label={"Event URL"}>
              <EditableField
                initialValues={{ name: "handle", value: product.handle }}
                onSave={handleAttributeSave}
                display={<div>https://jumpcomedy.com/e/{product.handle}</div>}
              >
                {(props: any) => (
                  <div className={"flex join items-center"}>
                    <div
                      className={"join-item bg-gray-200 p-3 text-sm rounded"}
                    >
                      https://jumpcomedy.com/e/
                    </div>
                    <div className={"w-full  join-item"}>
                      <TextInput
                        additionalClassNames={"text-sm"}
                        name={"value"}
                      />
                    </div>
                  </div>
                )}
              </EditableField>
            </GridItem>
            {productCategories.length > 1 && (
              <GridItem label={"Categories"}>
                <EditableField
                  initialValues={{
                    name: "product_categories",
                    value: product.categories.map((pc) => pc.id),
                  }}
                  onSave={handleAttributeSave}
                  display={
                    <div className={"flex gap-x-2"}>
                      {product.categories.map((pc) => (
                        <div
                          key={pc.id}
                          className={
                            "p-1 text-xs text-black bg-gray-300 rounded"
                          }
                        >
                          {pc.name}
                        </div>
                      ))}
                    </div>
                  }
                >
                  {(props: any) => (
                    <div>
                      {productCategories.map((pc, idx) => (
                        <CheckboxInput
                          key={pc.id}
                          defaultChecked={product.categories
                            .map((pc) => pc.id)
                            .includes(pc.id)}
                          label={pc.name}
                          name={"value"}
                          value={pc.id}
                        />
                      ))}
                    </div>
                  )}
                </EditableField>
              </GridItem>
            )}
            <GridItem label={"Tax"}>
              <EditableToggleField
                defaultChecked={product.isTaxable}
                offValue={false}
                onValue={true}
                onText={"Tax is charged"}
                offText={"Tax is not charged"}
                onSave={async (value: string) => {
                  await handleAttributeSave({ name: "is_taxable", value });
                }}
              />
            </GridItem>
            <GridItem
              label={"Created By"}
              tooltip={
                "The person that created the event. By default, order notifications are sent to this email."
              }
            >
              <EditableField
                initialValues={{
                  name: "created_by",
                  value: product.createdBy.id,
                }}
                onSave={handleAttributeSave}
                display={product.createdBy.email}
              >
                {(props: any) => (
                  <SelectInput
                    label={"Created By"}
                    name={"value"}
                    optionValueField={"id"}
                    optionDisplayField={"email"}
                    options={account.users}
                  />
                )}
              </EditableField>
            </GridItem>
            <GridItem
              label={"Add to Cart Message"}
              tooltip={
                "The customer is shown this message when they add this event to their cart. They have to acknowledge they saw this message before it can be added to cart. Use it for things you REALLY want the customer to read before buying."
              }
            >
              <EditableField
                initialValues={{
                  name: "add_to_cart_message",
                  value: product.add_to_cart_message,
                }}
                onSave={handleAttributeSave}
                display={product.add_to_cart_message}
                emptyDisplay={"None"}
              >
                {(props: any) => (
                  <TextInput
                    textarea={true}
                    name="value"
                    label={"Add to Cart Message"}
                    placeholder={
                      "This message is displayed in a popup when hitting the Add To Cart button. Leave blank to avoid showing this."
                    }
                  />
                )}
              </EditableField>
            </GridItem>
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
              label={"Widget Low Inventory Message"}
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
                  <TextInput name="value" label={"Low Inventory Message"} />
                )}
              </EditableField>
            </GridItem>
            <GridItem
              label={"Order Email Message"}
              tooltip={
                "This message is shown at the top of the email received by the customer when they place an order."
              }
            >
              <EditableField
                initialValues={{
                  name: "order_email_message",
                  value: product.order_email_message,
                }}
                onSave={handleAttributeSave}
                display={
                  <div>
                    {product.order_email_message ? (
                      <div
                        dangerouslySetInnerHTML={{
                          __html: product.order_email_message
                            ? product.order_email_message.length >= 500
                              ? `${product.order_email_message.substring(0, 500)}...`
                              : product.order_email_message
                            : "",
                        }}
                      ></div>
                    ) : (
                      <div>No custom message</div>
                    )}
                  </div>
                }
              >
                {(props: any) => (
                  <div className={"w-full"}>
                    <TiptapEditor
                      onUpdate={(html: string) => {
                        props.setFieldValue("value", html);
                      }}
                      content={product.order_email_message as string}
                    />
                  </div>
                )}
              </EditableField>
            </GridItem>
          </div>
        )}
      </div>
      <ShowMoreLess
        is_more={showMore}
        onChange={() => setShowMore(!showMore)}
      />
      <div
        className={
          "mt-6 flex justify-between items-center gap-x-2  bg-gray-200 p-2 rounded mb-2"
        }
      >
        <h2 className={"text-xl font-bold"}>Show Info</h2>
        <div className={"flex gap-x-2"}>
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
      </div>
      <div>
        <div className={"flex flex-col gap-4"}>
          {_.orderBy(
            product.variants,
            ["startsAt"],
            [variantSortDirection],
          ).map((v) => (
            <React.Fragment key={v.id}>
              {(isUtcShowtimeInFuture(v.startsAtUtc) || showOlderShows) && (
                <VariantForm
                  showDeleteOption={product.variants.length > 1}
                  isTaxable={product.isTaxable}
                  variant={v}
                  onSave={() => onSave()}
                />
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
      </div>
    </div>
  );
}
