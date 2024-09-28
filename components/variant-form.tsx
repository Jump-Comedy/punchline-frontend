import {
  ProductVariant,
  ReminderNotificationStrategy,
  ServiceFeeStrategy,
  TaxStrategy,
} from "@models/models";
import * as React from "react";
import { useState } from "react";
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
import { useDeleteVariantMutation } from "@store/apiSlice";
import useSeatingCharts from "@hooks/seating-charts";
import VariantSeatingManager from "@components/variant-seating-manager";
import ShowVariantInfo from "@components/show-variant-info";
import EditReminderMessage from "@components/edit-reminder-message";
import GridItem from "@components/grid-item";
import ShowMoreLess from "@components/show-more-less";
import useUpdateVariantAttribute from "@hooks/update-variant-attribute";
import VariantPrice from "@components/fields/variant-prices";
import VariantInventory from "@components/fields/variant-inventory";
import { formatAmount } from "@utils/price";
import VariantThumbnail from "@components/fields/variant-thumbnail";

function getCustomerPaysPrice(variant: ProductVariant) {
  return formatAmount(
    variant.prices[0].currency_code,
    variant.customerPaysPrice,
  );
}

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

  const [deleteVariant] = useDeleteVariantMutation();
  const [showSeatingChartManagementForm, setShowSeatingChartManagementForm] =
    useState(false);
  const [showEditReminderMessageForm, setShowEditReminderMessageForm] =
    useState(false);
  const [showMore, setShowMore] = useState(false);

  const handleDeleteVariant = useErrorHandler(
    async (variant_id: string) => {
      await deleteVariant(variant_id).unwrap();
      onSave();
    },
    { successMessage: "Show deleted successfully" },
  );

  const { saveVariantAttribute: handleVariantAttributeSave } =
    useUpdateVariantAttribute({ variant_id: variant.id, onSave });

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
          <VariantPrice variant={variant} onSave={onSave} />
          <GridItem label={"Inventory"}>
            <VariantInventory variant={variant} onSave={onSave} />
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
                    emptyDisplay={
                      "Sale ends a little after showtime. Only specify a date here if you want to end sales before showtime. "
                    }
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
                  label={"Title"}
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
                    emptyDisplay={"No title exists"}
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
                    onText={`You absorb service fees and make less money. Customer pays ${getCustomerPaysPrice(variant)}`}
                    offText={`Service fees are passed to customer who pays ${getCustomerPaysPrice(variant)}`}
                    onSave={async (value: string) => {
                      await handleVariantAttributeSave({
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
                        onText={`You absorb taxes and make less money. Customer pays ${getCustomerPaysPrice(variant)}`}
                        offText={`You pass taxes to customer who pays ${getCustomerPaysPrice(variant)}`}
                        onSave={async (value: string) => {
                          await handleVariantAttributeSave({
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
                <GridItem
                  label={"Low Stock Message"}
                  tooltip={
                    "Message that is displayed when inventory falls below threshold."
                  }
                >
                  <EditableField
                    initialValues={{
                      name: "low_inventory_message",
                      value: variant.low_inventory_message,
                      variant_id: variant.id,
                    }}
                    onSave={handleVariantAttributeSave}
                    display={
                      <div>
                        {variant.low_inventory_message
                          ? variant.low_inventory_message
                          : "Only X left"}
                      </div>
                    }
                  >
                    {(props: any) => (
                      <div className={"w-full"}>
                        <p className={"mb-2"}>
                          You can use these variables to customize the message:
                        </p>
                        <ul className={"list-disc pl-4"}>
                          <li>
                            <span className={"font-mono"}>
                              &#123;&#123;remaining_quantity&#125;&#125;
                            </span>{" "}
                            - Prints the remaining quantity, e.g., 29
                          </li>
                          <li>
                            <span className={"font-mono"}>
                              &#123;&#123;remaining_percentage&#125;&#125;
                            </span>{" "}
                            - Prints the remaining quantity, e.g., 29%
                          </li>
                          <li>
                            <span className={"font-mono"}>
                              &#123;&#123;remaining_percentage_rounded_to_5&#125;&#125;
                            </span>
                            - Prints the remaining percentage rounded to the
                            nearest 5, e.g., 30%, 35% and so on
                          </li>
                          <li>
                            <span className={"font-mono"}>
                              &#123;&#123;quantity_5_or_less_percentage_otherwise&#125;&#125;
                            </span>
                            - Prints the actual quantity left if it is 5 or
                            less, and percentage otherwise
                          </li>
                        </ul>
                        <TextInput
                          textarea={true}
                          name={"value"}
                          label={"Low Stock Message"}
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
                <VariantThumbnail variant={variant} onSave={onSave} />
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
