import {
  ProductVariant,
  ReminderNotificationStrategy,
  ServiceFeeStrategy,
  TaxStrategy,
} from "@models/models";
import * as React from "react";
import { useEffect, useState } from "react";
import { getVariantShowtimeOnly } from "@components/variant-info";
import { FaInfo, FaTrash } from "react-icons/fa";
import ConfirmPromptButton from "@components/confirm-prompt-button";
import { EditableField } from "@components/forms/editable-field";
import ShowtimeSelector from "@components/showtime-selector";
import {
  formatDate,
  formatDateStored,
  fromDateStoredToDate,
} from "@utils/date";
import { TextInput } from "@components/forms/text-input";
import { SelectInput } from "@components/forms/select-input";
import AddParticipantToVariant from "@components/add-participant-to-variant";
import EditableToggleField from "@components/forms/editable-toggle-field";
import { useErrorHandler } from "@hooks/error-handler";
import {
  useDeleteStoreProductCacheMutation,
  useDeleteVariantMutation,
  useUpdateVariantAttributeMutation,
} from "@store/apiSlice";
import useSeatingCharts from "@hooks/seating-charts";
import VariantSeatingManager from "@components/variant-seating-manager";
import ShowVariantInfo from "@components/show-variant-info";
import EditReminderMessage from "@components/edit-reminder-message";
import { formatMoneyAmount } from "@utils/price";
import CurrencyField from "@components/forms/currency-field";
import GridItem from "@components/grid-item";
import ShowMoreLess from "@components/show-more-less";
import VariantPricing from "@components/variant-pricing";
import { MoneyAmount } from "@medusajs/medusa";

export default function VariantForm({
  variant,
  onSave,
  showDeleteOption,
  isTaxable,
}: {
  showDeleteOption: boolean;
  variant: ProductVariant;
  isTaxable: boolean;
  onSave: () => void;
}) {
  const seatingCharts = useSeatingCharts();
  const [showVariantInfo, setShowVariantInfo] = useState<ProductVariant>();

  const [deleteStoreProductCache] = useDeleteStoreProductCacheMutation();
  const [updateVariantAttribute] = useUpdateVariantAttributeMutation();
  const [deleteVariant] = useDeleteVariantMutation();
  const [showSeatingChartManagementForm, setShowSeatingChartManagementForm] =
    useState(false);
  const [showEditReminderMessageForm, setShowEditReminderMessageForm] =
    useState(false);
  const [showMore, setShowMore] = useState(false);
  const [nonPriceListPrices, setNonPriceListPrices] = useState<MoneyAmount[]>();

  const handleDeleteVariant = useErrorHandler(
    async (variant_id: string) => {
      await deleteVariant(variant_id).unwrap();
      onSave();
    },
    { successMessage: "Show deleted successfully" },
  );

  const handleVariantAttributeSave = useErrorHandler(
    async (values: { variant_id: string; name: string; value: string }) => {
      await updateVariantAttribute({
        ...values,
      }).unwrap();
      onSave();
    },
    { successMessage: "Saved successfully" },
  );

  useEffect(() => {
    if (!variant) return;
    setNonPriceListPrices(variant.prices.filter((p) => !p.price_list));
  }, [variant]);

  if (!nonPriceListPrices) return <div>Loading...</div>;
  return (
    <div key={variant.id}>
      <div className={"border-2 border-solid border-accent"}>
        <div className={"flex justify-between bg-accent text-white p-1"}>
          <a
            href={"#"}
            id={`show-${variant.id}`}
            className={"font-bold text-black"}
          >
            {getVariantShowtimeOnly(variant)}
          </a>
          <div className={"flex gap-x-4 text-black"}>
            <button type={"button"} onClick={() => setShowVariantInfo(variant)}>
              <FaInfo className="h-5 w-5" aria-hidden="true" />
            </button>
            {showDeleteOption && (
              <ConfirmPromptButton
                classNames={""}
                buttonLabel={<FaTrash className="h-5 w-5" aria-hidden="true" />}
                onConfirm={() => handleDeleteVariant(variant.id)}
              ></ConfirmPromptButton>
            )}
          </div>
        </div>
        <div>
          <GridItem label={"Showtime"}>
            <EditableField
              initialValues={{
                name: "showtime",
                value: variant.startsAt,
                variant_id: variant.id,
              }}
              onSave={handleVariantAttributeSave}
              display={getVariantShowtimeOnly(variant)}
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
                    selected={fromDateStoredToDate(variant.startsAt)}
                  />
                </div>
              )}
            </EditableField>
          </GridItem>
          <GridItem label={"Price"}>
            <div className={"flex flex-col gap-y-4"}>
              <div className={"flex gap-x-4"}>
                {nonPriceListPrices.map((p) => (
                  <div key={p.id}>
                    <EditableField
                      initialValues={{
                        value: "",
                        currencyCode: p.currency_code,
                        amount: Number(p.amount) / 100,
                        variant_id: variant.id,
                        name: "regular_price",
                        price_id: p.id,
                      }}
                      onSave={async (values) => {
                        await handleVariantAttributeSave({
                          variant_id: variant.id,
                          name: "regular_price",
                          value: JSON.stringify({
                            id: values.price_id,
                            amount: Number(values.amount) * 100,
                            currency_code: values.currencyCode,
                          }),
                        });
                      }}
                      display={
                        <div className="p-1 text-xs text-black bg-gray-300 rounded">
                          {formatMoneyAmount(p)}
                        </div>
                      }
                    >
                      {(props: any) => (
                        <div className={"flex flex-col gap-2"}>
                          <div>
                            <CurrencyField />
                          </div>
                          <div className={"w-44"}>
                            <TextInput name={"amount"} label={"Price"} />
                          </div>
                        </div>
                      )}
                    </EditableField>
                  </div>
                ))}
              </div>
              <div>
                <VariantPricing
                  onUpdate={() => {
                    deleteStoreProductCache(variant.product_id);
                    onSave();
                  }}
                  variant={variant}
                />
              </div>
            </div>
          </GridItem>
          <GridItem label={"Inventory"}>
            <EditableField
              initialValues={{
                name: "inventory_quantity",
                value: variant.inventory_quantity + variant.ticketsSoldCount,
                variant_id: variant.id,
              }}
              onSave={handleVariantAttributeSave}
              valueType={"integer"}
              display={
                <div>
                  Sold {variant.ticketsSoldCount} of{" "}
                  {variant.inventory_quantity + variant.ticketsSoldCount}
                </div>
              }
            >
              {(props: any) => (
                <div className={"w-32"}>
                  <TextInput name={"value"} label={"Total Inventory"} />
                </div>
              )}
            </EditableField>
          </GridItem>
          <div>
            {showMore && (
              <div>
                <GridItem
                  label={"Stop Selling At"}
                  tooltip={
                    "Leave blank if you want to stop sales right before showtime. If you want to stop selling before the event date, specify a date."
                  }
                >
                  <EditableField
                    initialValues={{
                      name: "stop_selling_at",
                      value: variant.stopSellingAt,
                      variant_id: variant.id,
                    }}
                    display={
                      variant.stopSellingAt
                        ? `Tickets go off sale at ${formatDate(variant.stopSellingAt)}`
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
                          variant.stopSellingAt
                            ? new Date(variant.stopSellingAt)
                            : null
                        }
                      />
                    )}
                  </EditableField>
                </GridItem>
                <GridItem
                  label={"Subtitle"}
                  tooltip={
                    "Shown right on the ticket and next to show information. Fill this out if you want the user to read something for sure."
                  }
                >
                  <EditableField
                    initialValues={{
                      name: "title",
                      value: variant.title,
                      variant_id: variant.id,
                    }}
                    onSave={handleVariantAttributeSave}
                    display={variant.title}
                    emptyDisplay={"No subtitle exists"}
                  >
                    {(props: any) => (
                      <TextInput name={"value"} label={"Subtitle"} />
                    )}
                  </EditableField>
                </GridItem>
                <GridItem
                  label={"Pay What You Like (Price is Minimum)"}
                  tooltip={
                    "When enabled, customers can choose what price to pay with the Price field being the minimum price they can pay."
                  }
                >
                  <div className={"flex gap-x-2 items-center"}>
                    <div>
                      <EditableToggleField
                        defaultChecked={variant.is_pay_what_you_like}
                        offValue={false}
                        onValue={true}
                        onSave={async (value: string) => {
                          await handleVariantAttributeSave({
                            variant_id: variant.id,
                            name: "is_pay_what_you_like",
                            value,
                          });
                        }}
                      />
                    </div>
                    {variant.is_pay_what_you_like && (
                      <div>
                        <EditableField
                          initialValues={{
                            name: "pay_what_you_like_label",
                            value: variant.pay_what_you_like_label,
                            variant_id: variant.id,
                          }}
                          onSave={handleVariantAttributeSave}
                          display={
                            <div className={"text-xs"}>
                              {variant.pay_what_you_like_label
                                ? variant.pay_what_you_like_label
                                : "Add Call to Action"}
                            </div>
                          }
                          emptyDisplay={"No subtitle exists"}
                        >
                          {(props: any) => (
                            <TextInput
                              placeholder={"e.g., Pay What You Like or Donate"}
                              name={`value`}
                              label={"Call to Action"}
                            />
                          )}
                        </EditableField>
                      </div>
                    )}
                  </div>
                </GridItem>
                <GridItem
                  label={"Absorb Service Fees"}
                  tooltip={
                    "When on, the service fee is NOT passed to the customer but absorbed by yourself."
                  }
                >
                  <EditableToggleField
                    defaultChecked={
                      variant.serviceFeeStrategy === ServiceFeeStrategy.ABSORB
                    }
                    offValue={ServiceFeeStrategy.PASS_TO_CUSTOMER}
                    onValue={ServiceFeeStrategy.ABSORB}
                    onText={"You absorb service fees and make less money"}
                    offText={"Service fees are passed to customer"}
                    onSave={async (value: string) => {
                      await handleVariantAttributeSave({
                        variant_id: variant.id,
                        name: "service_fee_strategy",
                        value,
                      });
                    }}
                  />
                </GridItem>
                <>
                  {isTaxable && (
                    <GridItem
                      label={"Absorb Taxes"}
                      tooltip={
                        "When enabled, the tax on the ticket is not paid by customer but deducted from the price of the ticket and covered by you."
                      }
                    >
                      <EditableToggleField
                        defaultChecked={
                          variant.taxStrategy === TaxStrategy.ABSORB
                        }
                        offValue={TaxStrategy.PASS_TO_CUSTOMER}
                        onValue={TaxStrategy.ABSORB}
                        onText={"You absorb taxes and make less money"}
                        offText={"Customer pays taxes on the ticket price"}
                        onSave={async (value: string) => {
                          await handleVariantAttributeSave({
                            variant_id: variant.id,
                            name: "tax_strategy",
                            value,
                          });
                        }}
                      />
                    </GridItem>
                  )}
                </>
                <GridItem
                  label={"Low Stock Alert"}
                  tooltip={
                    "When there are this many tickets left to be sold, a low stock alert appears on the page"
                  }
                >
                  <EditableField
                    initialValues={{
                      name: "low_inventory_warning_threshold",
                      value: variant.lowInventoryWarningThreshold,
                      variant_id: variant.id,
                    }}
                    onSave={handleVariantAttributeSave}
                    valueType={"integer"}
                    display={
                      <div>
                        Appears when {variant.lowInventoryWarningThreshold}{" "}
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
                </GridItem>

                <>
                  {seatingCharts && seatingCharts.length !== 0 && (
                    <GridItem
                      label={"Seating Chart"}
                      tooltip={
                        "The seating chart for this show - you can configure more seating charts under 'Seating Charts' in the left-hand  menu."
                      }
                    >
                      <EditableField
                        initialValues={{
                          name: "seating_chart_id",
                          value: variant.seatingChart
                            ? variant.seatingChart.id
                            : undefined,
                          variant_id: variant.id,
                        }}
                        onSave={handleVariantAttributeSave}
                        display={
                          <div className={"flex gap-x-2"}>
                            <div>
                              {variant.seatingChart ? (
                                <button
                                  type={"button"}
                                  className={"link"}
                                  onClick={() =>
                                    setShowSeatingChartManagementForm(true)
                                  }
                                >
                                  {variant.seatingChart.name}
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
                    </GridItem>
                  )}
                </>
                <GridItem label={"Headliner"}>
                  <EditableField
                    initialValues={{
                      name: "headliners",
                      value: variant.variantParticipants
                        .filter((vp) => vp.role === "headliner")
                        .map((vp) => vp.participant),
                      variant_id: variant.id,
                    }}
                    onSave={handleVariantAttributeSave}
                    display={
                      <>
                        {variant.variantParticipants.filter(
                          (vp) => vp.role === "headliner",
                        ).length !== 0 ? (
                          <div className={"flex gap-x-2"}>
                            {variant.variantParticipants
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
                        productId={variant.product_id}
                        variant={variant}
                        type={"headliner"}
                      />
                    )}
                  </EditableField>
                </GridItem>
                <GridItem label={"Comics"}>
                  <EditableField
                    initialValues={{
                      name: "comics",
                      value: variant.variantParticipants
                        .filter((vp) => vp.role === "comic")
                        .map((vp) => vp.participant),
                      variant_id: variant.id,
                    }}
                    onSave={handleVariantAttributeSave}
                    display={
                      <>
                        {variant.variantParticipants.filter(
                          (vp) => vp.role === "comic",
                        ).length !== 0 ? (
                          <div className={"flex gap-x-2"}>
                            {variant.variantParticipants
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
                        productId={variant.product_id}
                        variant={variant}
                        type={"comic"}
                      />
                    )}
                  </EditableField>
                </GridItem>
                <GridItem
                  label={"Send Reminder Email"}
                  tooltip={
                    "Whether the customers receive an event reminder email a day before the show"
                  }
                >
                  <div className={"flex gap-x-2 items-center"}>
                    <div>
                      <EditableToggleField
                        defaultChecked={
                          variant.reminderNotificationStrategy ===
                          ReminderNotificationStrategy.SEND_DEFAULT
                        }
                        offValue={ReminderNotificationStrategy.DO_NOT_SEND}
                        onValue={ReminderNotificationStrategy.SEND_DEFAULT}
                        onSave={async (value: string) => {
                          await handleVariantAttributeSave({
                            variant_id: variant.id,
                            name: "reminder_notification_strategy",
                            value,
                          });
                        }}
                      />
                    </div>
                    <div>
                      {variant.reminderNotificationStrategy ===
                        ReminderNotificationStrategy.SEND_DEFAULT && (
                        <div className={"text-xs"}>
                          <button
                            onClick={() => setShowEditReminderMessageForm(true)}
                          >
                            Customize
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </GridItem>
              </div>
            )}
          </div>
          <ShowMoreLess
            is_more={showMore}
            onChange={() => setShowMore(!showMore)}
          />
        </div>
      </div>

      {showSeatingChartManagementForm && (
        <VariantSeatingManager
          onClose={() => setShowSeatingChartManagementForm(false)}
          variantId={variant.id}
        />
      )}
      {showVariantInfo && (
        <ShowVariantInfo
          variant={showVariantInfo}
          onClose={() => setShowVariantInfo(undefined)}
        />
      )}
      {showEditReminderMessageForm && (
        <EditReminderMessage
          show={true}
          defaultValue={variant.reminderMessage}
          onSave={async (message: string) => {
            await handleVariantAttributeSave({
              variant_id: variant.id,
              name: "reminder_message",
              value: message,
            });
            setShowEditReminderMessageForm(false);
          }}
          onCancel={() => setShowEditReminderMessageForm(false)}
        />
      )}
    </div>
  );
}
