"use client";
import * as React from "react";
import { useState } from "react";
import {
  useDeleteVariantMutation,
  useGetProductQuery,
  useUpdateProductAttributeMutation,
  useUpdateVariantAttributeMutation,
} from "@store/apiSlice";
import { EventTabs } from "@components/event-tabs";
import { PageNameNew } from "@components/page-name-new";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import { EditableField } from "@components/forms/editable-field";
import { TextInput } from "@components/forms/text-input";
import { CheckboxInput } from "@components/forms/checkbox-input";
import useProductCategories from "@hooks/product-categories";
import SelectVenue from "@components/select-venue";
import TiptapEditor from "@components/tiptap-editor";
import { useErrorHandler } from "@hooks/error-handler";
import EditableToggleField from "@components/forms/editable-toggle-field";
import { getVariantShowtimeOnly } from "@components/variant-info";
import "react-datepicker/dist/react-datepicker.css";
import {
  formatDate,
  formatDateStored,
  fromDateStoredToDate,
} from "@utils/date";
import ShowtimeSelector from "@components/showtime-selector";
import useSeatingCharts from "@hooks/seating-charts";
import { SelectInput } from "@components/forms/select-input";
import VariantSeatingManager from "@components/variant-seating-manager";
import { FaInfo, FaTrash } from "react-icons/fa";
import { ProductVariant, ReminderNotificationStrategy } from "@models/models";
import ShowVariantInfo from "@components/show-variant-info";
import AddVariant from "@components/add-variant";
import ConfirmPromptButton from "@components/confirm-prompt-button";
import AddParticipantToVariant from "@components/add-participant-to-variant";
import EditReminderMessage from "@components/edit-reminder-message";

export default function Page({ params }: any) {
  const { data: product, refetch } = useGetProductQuery(params.productId);
  const { productCategories } = useProductCategories();
  const [updateProductAttribute] = useUpdateProductAttributeMutation();
  const [updateVariantAttribute] = useUpdateVariantAttributeMutation();
  const [deleteVariant] = useDeleteVariantMutation();
  const [showVariantInfo, setShowVariantInfo] = useState<ProductVariant>();
  const [showAddVariantForm, setShowAddVariantForm] = useState(false);

  const seatingCharts = useSeatingCharts();
  const [
    variantIdForSeatingChartManagement,
    setVariantIdForSeatingChartManagement,
  ] = useState<string>();

  const handleDeleteVariant = useErrorHandler(
    async (variant_id: string) => {
      await deleteVariant(variant_id).unwrap();
      refetch();
    },
    { successMessage: "Show deleted successfully" },
  );

  const handleAttributeSave = useErrorHandler(
    async (values: { name: string; value: string }) => {
      await updateProductAttribute({
        product_id: params.productId,
        ...values,
      }).unwrap();
      refetch();
    },
    { successMessage: "Saved successfully" },
  );

  const handleVariantAttributeSave = useErrorHandler(
    async (values: { variant_id: string; name: string; value: string }) => {
      await updateVariantAttribute({
        ...values,
      }).unwrap();
      refetch();
    },
    { successMessage: "Saved successfully" },
  );
  if (!product || !productCategories) return <>Loading...</>;
  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink href={"/admin/events"} text={"Manage Events"} />
        <BreadcrumbsLastItem text={`Editing ${product.title}`} />
      </BreadcrumbsWrapper>
      <PageNameNew title={"Edit Event"}>
        <EventTabs activeId={"edit"} product={product} />
      </PageNameNew>
      <h2 className={"text-xl font-bold bg-gray-200 p-2 rounded mb-2"}>
        Basic Event Info
      </h2>
      <div className={"overflow-x-auto"}>
        <table className={"table"}>
          <tbody>
            <tr>
              <th>Title</th>
              <td>
                {" "}
                <EditableField
                  initialValues={{ name: "title", value: product.title }}
                  onSave={handleAttributeSave}
                  display={product.title}
                >
                  {(props: any) => (
                    <TextInput label="Event Title" name="value" type="text" />
                  )}
                </EditableField>
              </td>
            </tr>
            <tr>
              <th>Description</th>
              <td>
                <EditableField
                  initialValues={{
                    name: "description",
                    value: product.description,
                  }}
                  onSave={handleAttributeSave}
                  display={
                    <div
                      dangerouslySetInnerHTML={{
                        __html: product.description as string,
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
              </td>
            </tr>
            <tr>
              <th>Event URL</th>
              <td>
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
              </td>
            </tr>
            <tr>
              <th>Status</th>
              <td>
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
              </td>
            </tr>
            {productCategories.length > 1 && (
              <tr>
                <th>Categories</th>
                <td>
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
                </td>
              </tr>
            )}
            <tr>
              <th>Venue</th>
              <td>
                <EditableField
                  initialValues={{
                    name: "place",
                  }}
                  onSave={handleAttributeSave}
                  display={product.venue.name}
                >
                  {(props: any) => (
                    <SelectVenue
                      place_id={product.venue?.id}
                      place_name={product.venue?.name}
                      is_virtual={props.values.is_virtual}
                      onVirtualChange={(virtual) => {}}
                      onPlaceIdChange={(place_id) =>
                        props.setFieldValue("value", place_id)
                      }
                    />
                  )}
                </EditableField>
              </td>
            </tr>
            <tr>
              <th>Tax</th>
              <td>
                {" "}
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
              </td>
            </tr>
            <tr>
              <th>Add to Cart Message</th>
              <td>
                {" "}
                <EditableField
                  initialValues={{
                    name: "add_to_cart_message",
                    value: product.add_to_cart_message,
                  }}
                  onSave={handleAttributeSave}
                  display={product.add_to_cart_message}
                  emptyDisplay={"Add 'Add to Cart' Message"}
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
              </td>
            </tr>
          </tbody>
        </table>
        <div
          className={
            "flex justify-between items-center gap-x-2  bg-gray-200 p-2 rounded mb-2"
          }
        >
          <h2 className={"text-xl font-bold"}>Show Info</h2>
          <button
            className={"btn btn-sm btn-accent"}
            onClick={() => setShowAddVariantForm(true)}
          >
            Create Show
          </button>
        </div>
        <div>
          <table className={"table"}>
            {product.variants.map((v) => (
              <React.Fragment key={v.id}>
                <tbody className={"border-2 border-solid border-jump"}>
                  <tr>
                    <td colSpan={2} className={"text-white bg-jump"}>
                      <div className={"flex justify-between"}>
                        <a
                          href={"#"}
                          id={`show-${v.id}`}
                          className={"font-bold"}
                        >
                          {getVariantShowtimeOnly(v)}
                        </a>
                        <div className={"flex gap-x-4"}>
                          <button
                            type={"button"}
                            onClick={() => setShowVariantInfo(v)}
                          >
                            <FaInfo className="h-5 w-5" aria-hidden="true" />
                          </button>
                          {product.variants.length > 1 && (
                            <ConfirmPromptButton
                              classNames={""}
                              buttonLabel={
                                <FaTrash
                                  className="h-5 w-5"
                                  aria-hidden="true"
                                />
                              }
                              onConfirm={() => handleDeleteVariant(v.id)}
                            ></ConfirmPromptButton>
                          )}
                        </div>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <th>Showtime</th>
                    <td>
                      <EditableField
                        initialValues={{
                          name: "showtime",
                          value: v.startsAt,
                          variant_id: v.id,
                        }}
                        onSave={handleVariantAttributeSave}
                        display={getVariantShowtimeOnly(v)}
                      >
                        {(props: any) => (
                          <div>
                            <ShowtimeSelector
                              onChange={(date: Date) => {
                                props.setFieldValue(
                                  "value",
                                  formatDateStored(date.toString()),
                                );
                              }}
                              selected={fromDateStoredToDate(v.startsAt)}
                            />
                          </div>
                        )}
                      </EditableField>
                    </td>
                  </tr>
                  <tr>
                    <th>Stop Selling At</th>
                    <td>
                      <EditableField
                        initialValues={{
                          name: "stop_selling_at",
                          value: v.stopSellingAt,
                          variant_id: v.id,
                        }}
                        display={
                          v.stopSellingAt
                            ? `Tickets go off sale at ${formatDate(v.stopSellingAt)}`
                            : ""
                        }
                        onSave={handleVariantAttributeSave}
                        emptyDisplay={"Sale ends right before showtime. "}
                      >
                        {(props: any) => (
                          <ShowtimeSelector
                            onChange={(date: Date) => {
                              props.setFieldValue("value", date);
                            }}
                            selected={
                              v.stopSellingAt ? new Date(v.stopSellingAt) : null
                            }
                          />
                        )}
                      </EditableField>
                    </td>
                  </tr>
                  <tr>
                    <th>Subtitle</th>
                    <td>
                      <EditableField
                        initialValues={{
                          name: "title",
                          value: v.title,
                          variant_id: v.id,
                        }}
                        onSave={handleVariantAttributeSave}
                        display={v.title}
                        emptyDisplay={"No subtitle exists"}
                      >
                        {(props: any) => (
                          <TextInput name={"value"} label={"Subtitle"} />
                        )}
                      </EditableField>
                    </td>
                  </tr>
                  <tr>
                    <th>Inventory</th>
                    <td>
                      <EditableField
                        initialValues={{
                          name: "inventory_quantity",
                          value: v.inventory_quantity + v.ticketsSoldCount,
                          variant_id: v.id,
                        }}
                        onSave={handleVariantAttributeSave}
                        valueType={"integer"}
                        display={
                          <div>
                            Sold {v.ticketsSoldCount} of{" "}
                            {v.inventory_quantity + v.ticketsSoldCount}
                          </div>
                        }
                      >
                        {(props: any) => (
                          <div className={"w-32"}>
                            <TextInput
                              name={"value"}
                              label={"Total Inventory"}
                            />
                          </div>
                        )}
                      </EditableField>
                    </td>
                  </tr>
                  <tr>
                    <th>Low Stock Alert</th>
                    <td>
                      <EditableField
                        initialValues={{
                          name: "low_inventory_warning_threshold",
                          value: v.lowInventoryWarningThreshold,
                          variant_id: v.id,
                        }}
                        onSave={handleVariantAttributeSave}
                        valueType={"integer"}
                        display={
                          <div>
                            Appears when {v.lowInventoryWarningThreshold}{" "}
                            tickets left.
                          </div>
                        }
                      >
                        {(props: any) => (
                          <div className={"w-44"}>
                            <TextInput
                              name={"value"}
                              label={"Low Inventory Warning At"}
                            />
                          </div>
                        )}
                      </EditableField>
                    </td>
                  </tr>

                  {seatingCharts && seatingCharts.length !== 0 && (
                    <tr>
                      <th>Seating Chart</th>
                      <td>
                        <EditableField
                          initialValues={{
                            name: "seating_chart_id",
                            value: v.seatingChart
                              ? v.seatingChart.id
                              : undefined,
                            variant_id: v.id,
                          }}
                          onSave={handleVariantAttributeSave}
                          display={
                            <div className={"flex gap-x-2"}>
                              <div>
                                {v.seatingChart ? (
                                  <button
                                    type={"button"}
                                    className={"link"}
                                    onClick={() =>
                                      setVariantIdForSeatingChartManagement(
                                        v.id,
                                      )
                                    }
                                  >
                                    {v.seatingChart.name}
                                  </button>
                                ) : (
                                  "No Seating Chart"
                                )}
                              </div>
                            </div>
                          }
                        >
                          {(props: any) => (
                            <div className={"w-44"}>
                              <SelectInput
                                defaultDisplay={"Select Seating Chart"}
                                name={`value`}
                                label={"Seating Chart"}
                                options={seatingCharts}
                                optionValueField={"id"}
                                optionDisplayField={"name"}
                              />
                            </div>
                          )}
                        </EditableField>
                      </td>
                    </tr>
                  )}
                  <tr>
                    <th>Headliner</th>
                    <td>
                      <EditableField
                        initialValues={{
                          name: "headliners",
                          value: v.variantParticipants
                            .filter((vp) => vp.role === "headliner")
                            .map((vp) => vp.participant),
                          variant_id: v.id,
                        }}
                        onSave={handleVariantAttributeSave}
                        display={
                          <>
                            {v.variantParticipants.filter(
                              (vp) => vp.role === "headliner",
                            ).length !== 0 ? (
                              <div className={"flex gap-x-2"}>
                                {v.variantParticipants
                                  .filter((vp) => vp.role === "headliner")
                                  .map((vp) => (
                                    <div
                                      key={vp.participant.id}
                                      className={
                                        "p-1 text-xs text-black bg-gray-300 rounded"
                                      }
                                    >
                                      {vp.participant.name}
                                    </div>
                                  ))}
                              </div>
                            ) : (
                              <div>None</div>
                            )}
                          </>
                        }
                      >
                        {(props: any) => (
                          <AddParticipantToVariant
                            onChange={(participants) => {
                              props.setFieldValue(
                                "value",
                                JSON.stringify(participants.map((p) => p.id)),
                              );
                            }}
                            productId={product.id}
                            variant={v}
                            type={"headliner"}
                          />
                        )}
                      </EditableField>
                    </td>
                  </tr>
                  <tr>
                    <th>Comics</th>
                    <td>
                      <EditableField
                        initialValues={{
                          name: "comics",
                          value: v.variantParticipants
                            .filter((vp) => vp.role === "comic")
                            .map((vp) => vp.participant),
                          variant_id: v.id,
                        }}
                        onSave={handleVariantAttributeSave}
                        display={
                          <>
                            {v.variantParticipants.filter(
                              (vp) => vp.role === "comic",
                            ).length !== 0 ? (
                              <div className={"flex gap-x-2"}>
                                {v.variantParticipants
                                  .filter((vp) => vp.role === "comic")
                                  .map((vp) => (
                                    <div
                                      key={vp.participant.id}
                                      className={
                                        "p-1 text-xs text-black bg-gray-300 rounded"
                                      }
                                    >
                                      {vp.participant.name}
                                    </div>
                                  ))}
                              </div>
                            ) : (
                              <div>None</div>
                            )}
                          </>
                        }
                      >
                        {(props: any) => (
                          <AddParticipantToVariant
                            onChange={(participants) => {
                              props.setFieldValue(
                                "value",
                                JSON.stringify(participants.map((p) => p.id)),
                              );
                            }}
                            productId={product.id}
                            variant={v}
                            type={"comic"}
                          />
                        )}
                      </EditableField>
                    </td>
                  </tr>
                  <tr>
                    <th>Send Reminder Email</th>
                    <td>
                      <div className={"flex gap-x-2 items-center"}>
                        <div>
                          <EditableToggleField
                            defaultChecked={
                              v.reminderNotificationStrategy ===
                              ReminderNotificationStrategy.SEND_DEFAULT
                            }
                            offValue={ReminderNotificationStrategy.DO_NOT_SEND}
                            onValue={ReminderNotificationStrategy.SEND_DEFAULT}
                            onText={"Reminder email will be sent."}
                            offText={"Reminder email will not be sent."}
                            onSave={async (value: string) => {
                              await handleVariantAttributeSave({
                                variant_id: v.id,
                                name: "reminder_notification_strategy",
                                value,
                              });
                            }}
                          />
                        </div>
                        {v.reminderNotificationStrategy ===
                          ReminderNotificationStrategy.SEND_DEFAULT && (
                          <div className={"text-xs"}>Customize</div>
                        )}
                      </div>
                    </td>
                  </tr>
                </tbody>
                <tbody>
                  <td colSpan={2} className={"h-4"}></td>
                </tbody>
              </React.Fragment>
            ))}
          </table>
          {variantIdForSeatingChartManagement && (
            <VariantSeatingManager
              onClose={() => setVariantIdForSeatingChartManagement("")}
              variantId={variantIdForSeatingChartManagement}
            />
          )}
          {showVariantInfo && (
            <ShowVariantInfo
              variant={showVariantInfo}
              onClose={() => setShowVariantInfo(undefined)}
            />
          )}
          {showAddVariantForm && (
            <AddVariant
              onSuccess={(variant) => {
                refetch();
                setShowAddVariantForm(false);
                window.location.href = `#show-${variant.id}`;
              }}
              onClose={() => setShowAddVariantForm(false)}
              productId={product.id}
            />
          )}
        </div>
      </div>
    </>
  );
}
