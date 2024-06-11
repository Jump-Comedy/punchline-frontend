import { SelectInput } from "./select-input";
import { TextInput } from "./text-input";
import { TrashIcon } from "@heroicons/react/solid";
import * as React from "react";
import { useCallback, useEffect, useState } from "react";
import "react-quill/dist/quill.snow.css";
import {
  useGetCustomerPaysPriceMutation,
  useInviteParticipantMutation,
  useLazyGetAllParticipantsQuery,
  useLazyGetParticipantQuery,
} from "../../store/apiSlice";
import { Form, Formik, FormikProps } from "formik";
import { formatDateStored, toShowtime } from "../../utils/date";
import { DropdownMultipleCombobox } from "../participant-picker";
import {
  Participant,
  PlaceAddress,
  ReminderNotificationStrategy,
  ServiceFeeStrategy,
  TaxStrategy,
} from "../../models/models";
import DatePicker from "react-datepicker";

import "react-datepicker/dist/react-datepicker.css";
import { toast, ToastContainer } from "react-toastify";
import { toastOptions } from "../../utils/toast-options";
import Places from "../places";
import useSeatingCharts from "../../hooks/seating-charts";
import { PAYMENT_STRATEGIES, REMINDER_OPTIONS } from "../../utils/reference";
import VariantSeatingManager from "../variant-seating-manager";
import useProductCategories from "../../hooks/product-categories";
import EventPreviewLinks from "../event-preview-links";
import CurrencyField from "./currency-field";
import Link from "next/link";
import { CheckboxInput } from "./checkbox-input";
import { useAccount } from "../../hooks/account";
import { useAdminUser } from "../../hooks/admin-user";
import UpdateProductThumbnail from "../update-product-thumbnail";
import _ from "lodash";
import { formatAmount } from "../../utils/price";
import EditReminderMessage from "../edit-reminder-message";
import { FaCopy, FaExpand, FaInfo, FaMinus, FaPlus } from "react-icons/fa";
import { FaMinimize } from "react-icons/fa6";
import { ActionMeta } from "react-select";
import TiptapEditor from "@components/tiptap-editor";
import SelectVirtualEvent from "@components/select-virtual-event";

type EventFormFieldsProps = {
  onSubmit: (a: EventValues) => void;
  initialValues: EventValues;
  submitButtonText: string;
};

export type Show = {
  id?: string;
  startDateTime: string;
  startDateTimeDate: Date;
  hideDetails?: boolean;
  title: string;
  price: number;
  originalInventoryQuantity: number;
  ticketsSoldCount?: number;
  lowInventoryWarningThreshold: number;
  seatingChartId?: string;
  serviceFeeStrategy?: string;
  taxStrategy?: string;
  variantId: string;
  participants: Participant[];
  headliners: Participant[];
  stopSellingAt?: Date;
  customerPaysPrice?: number;
  reminderNotificationStrategy: string;
  reminderMessage?: string;
  is_pay_what_you_like?: boolean;
  pay_what_you_like_label?: string;
};
export type EventValues = {
  id?: string;
  createdByUserId?: string;
  currencyCode: string;
  providerPlaceId?: string; // outgoing
  title: string;
  handle: string | null;
  description?: string;
  shows: Show[];
  thumbnail: any;
  status: string;
  productCategoryId: string[];
  accountId: string;
  participantName: string;
  participantEmail: string;
  venue?: PlaceAddress; // incoming
  orderCount?: number;
  paymentStrategy: string;
  eligibleForContestGiveaway?: boolean;
  availableAt?: Date;
  externalOrderUrl?: string;
  lowInventoryMessage?: string;
  isTaxable: boolean;
  add_to_cart_message?: string;
  is_virtual?: boolean;
};
const emptyShow: Show = {
  startDateTime: "",
  title: "",
  startDateTimeDate: new Date(),
  price: 0,
  variantId: "",
  participants: [],
  headliners: [],
  originalInventoryQuantity: 100,
  lowInventoryWarningThreshold: 10,
  reminderNotificationStrategy:
    ReminderNotificationStrategy.DO_NOT_SEND.toString(),
};

export const multiplyAmountsBy100AndConvertNumbers = (
  values: EventValues,
): EventValues => {
  const newValues = { ...values };
  newValues.shows = values.shows.map((s) => ({
    ...s,
    price: Math.round(s.price * 100),
    originalInventoryQuantity: Number(s.originalInventoryQuantity),
  }));
  return newValues;
};

function checkboxValueToBoolean(checkbox: any, trueValue: string): boolean {
  const result =
    checkbox.value === trueValue ||
    (checkbox.value?.length && checkbox.value[0] === trueValue);
  return !!result;
}

export function EventFormFields({
  onSubmit,
  initialValues,
  submitButtonText,
}: EventFormFieldsProps) {
  const account = useAccount();
  const adminUser = useAdminUser();
  const { productCategories } = useProductCategories();
  const [getParticipants] = useLazyGetAllParticipantsQuery();
  const [getParticipant] = useLazyGetParticipantQuery();
  const [inviteParticipant] = useInviteParticipantMutation();
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [render, setRender] = useState(0);
  const [loadParticipants, setLoadParticipants] = useState(0);
  const [showNewParticipantModal, setShowNewParticipantModal] = useState(false);
  const [newParticipantType, setNewParticipantType] = useState<string>();
  const [newParticipantShowIndex, setNewParticipantShowIndex] = useState(-1);
  const [submitting, setSubmitting] = useState(false);
  const seatingCharts = useSeatingCharts();
  const [showAdvancedOptions, setShowAdvancedOptions] = useState(false);
  const [showVariantInfo, setShowVariantInfo] = useState<Show>();
  const [
    variantIdForSeatingChartManagement,
    setVariantIdForSeatingChartManagement,
  ] = useState<string>();
  const [getCustomerPaysPrice] = useGetCustomerPaysPriceMutation();
  const [
    variantIndexToCustomerPaysPriceText,
    setVariantIndexToCustomerPaysPriceText,
  ] = useState(new Map<number, string>());
  const [reminderMessageIndex, setReminderMessageIndex] = useState(-1);

  const [
    participantWhoseProfileCanBeAddedToDescription,
    setParticipantWhoseProfileCanBeAddedToDescription,
  ] = useState<Participant>();

  function getCustomerPaysPriceText(customerPaysPrice: number) {
    if (!_.isNumber(customerPaysPrice)) {
      return "";
    } else {
      return `(Customer pays ${formatAmount(initialValues.currencyCode, customerPaysPrice)})`;
    }
  }

  const updateCustomerPaysPrice = useCallback(
    async (
      chargeTaxesOnPrice: boolean,
      absorbServiceFee: boolean,
      absorbTax: boolean,
      index: number,
      variantId: string,
      price: number,
      accountId: string,
    ) => {
      const customerPaysPrice = await getCustomerPaysPrice({
        chargeTaxesOnPrice,
        variantId,
        accountId,
        absorbTax,
        absorbServiceFee,
        price: price * 100,
      }).unwrap();
      setVariantIndexToCustomerPaysPriceText((map) => {
        const newMap = structuredClone(map);
        newMap.set(index, getCustomerPaysPriceText(customerPaysPrice));
        return newMap;
      });
    },
    [],
  );

  useEffect(() => {
    const map = new Map<number, string>();
    for (let i = 0; i < initialValues.shows.length; i++) {
      map.set(
        i,
        getCustomerPaysPriceText(
          initialValues.shows[i].customerPaysPrice as number,
        ),
      );
    }
    setVariantIndexToCustomerPaysPriceText(map);
  }, []);

  const createParticipant = async (values: EventValues) => {
    let participant;
    try {
      participant = await inviteParticipant({
        participantName: values.participantName,
        participantEmail: values.participantEmail,
      }).unwrap();
      toast.success(`Added comic`, toastOptions);
    } catch (e: any) {
      toast.warning(`Could not add comic.`, toastOptions);
      return;
    }
    if (newParticipantType === "headliner") {
      values.shows[newParticipantShowIndex].headliners.push({
        name: values.participantName,
        id: participant.id,
      } as Participant);
    } else if (newParticipantType === "comic") {
      values.shows[newParticipantShowIndex].participants.push({
        name: values.participantName,
        id: participant.id,
      } as Participant);
    }
    setShowNewParticipantModal(false);
    setLoadParticipants((p) => p + 1);
  };

  useEffect(() => {
    if (!getParticipants) return;
    const load = async () => {
      setParticipants((await getParticipants()).data as Participant[]);
    };
    load();
  }, [getParticipants, loadParticipants]);

  const dateTimeChanged = (
    date: Date,
    props: FormikProps<EventValues>,
    index: number,
  ) => {
    props.setFieldValue(`shows[${index}].startDateTimeDate`, date);
    props.setFieldValue(
      `shows[${index}].startDateTime`,
      formatDateStored(date.toString()),
    );
  };

  const submitHandler = async (values: EventValues) => {
    try {
      setSubmitting(true);
      values.accountId = account?.id as string;
      await onSubmit(values);
      setSubmitting(false);
    } catch (e: any) {
      setSubmitting(false);
      throw e;
    }
  };

  useEffect(() => {
    if (!adminUser) return;
    if (!initialValues.createdByUserId) {
      initialValues.createdByUserId = adminUser.id;
    }
  }, [adminUser]);

  useEffect(() => {
    if (
      initialValues.externalOrderUrl ||
      initialValues.availableAt ||
      initialValues.lowInventoryMessage
    ) {
      setShowAdvancedOptions(true);
    }
  }, [
    initialValues.externalOrderUrl,
    initialValues.availableAt,
    initialValues.lowInventoryMessage,
  ]);

  if (!adminUser || !account || !productCategories)
    return <div>Loading...</div>;

  async function checkIfParticipantBioIsEligibleToBeAddedToDescription(
    actionMeta: ActionMeta<Participant>,
  ) {
    const MINIMUM_CHARS_IN_BIO = 20;
    if (actionMeta.action === "select-option" && actionMeta.option) {
      const participant = await getParticipant(actionMeta.option.id).unwrap();
      if (participant && participant.profile?.length > MINIMUM_CHARS_IN_BIO) {
        setParticipantWhoseProfileCanBeAddedToDescription(participant);
      }
    }
  }

  return (
    <>
      <Formik
        enableReinitialize={true}
        initialValues={initialValues}
        onSubmit={submitHandler}
      >
        {(props) => (
          <Form>
            <ToastContainer />
            <div className={"grid grid-cols-1 md:grid-cols-2 items-start"}>
              <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-4 max-w-lg">
                <div className={"flex gap-x-4 items-end"}>
                  <SelectInput
                    label="How do you want to get paid?"
                    disabled={initialValues.orderCount !== 0}
                    name="paymentStrategy"
                    optionDisplayField="name"
                    optionValueField="id"
                    defaultDisplay="Select an option"
                    options={PAYMENT_STRATEGIES}
                  />
                  <div
                    className="tooltip"
                    data-tip="You can choose between receiving automatic payments to your Stripe account at the time of order being placed, or receiving the funds after the event is over in a one-time payment. There is a very small fee (0.25%) if you choose one-time payment at the end. This setting cannot be changed once the first order has been received."
                  >
                    <div className={"text-xs text-gray-500 mb-3"}>
                      What is this?
                    </div>
                  </div>
                </div>
                <SelectInput
                  label={"Status"}
                  name={"status"}
                  options={["published", "draft"]}
                />

                {productCategories && productCategories.length > 1 && (
                  <div>
                    <div className={"text-sm"}>Categories</div>
                    {productCategories.map((pc, idx) => (
                      <CheckboxInput
                        key={pc.id}
                        defaultChecked={props.initialValues.productCategoryId.includes(
                          pc.id,
                        )}
                        label={pc.name}
                        name={`productCategoryId`}
                        value={pc.id}
                      />
                    ))}
                  </div>
                )}
                {!props.values.is_virtual && (
                  <div className={"form-control"}>
                    <div className={"label"}>
                      <span className={"label-text"}>
                        Venue{" "}
                        {!initialValues.venue?.name && (
                          <span>(start typing a name)</span>
                        )}
                      </span>
                    </div>

                    <Places
                      name={"providerPlaceId"}
                      defaultValue={{
                        label: initialValues.venue
                          ? initialValues.venue.name
                          : "",
                        value: initialValues.venue
                          ? initialValues.venue.id
                          : "",
                      }}
                      onChange={(pa: PlaceAddress) => {
                        props.setFieldValue("providerPlaceId", pa.id);
                      }}
                    />
                    <span className={"label-text mt-1"}>
                      <button
                        type={"button"}
                        className={"link"}
                        onClick={() => props.setFieldValue("is_virtual", true)}
                      >
                        Virtual event?
                      </button>
                    </span>
                  </div>
                )}
                {props.values.is_virtual && (
                  <div className={"form-control"}>
                    <div className={"label"}>
                      <span className={"label-text"}>
                        Virtual Venue{" "}
                        {!initialValues.venue?.name && (
                          <span>(start typing a name)</span>
                        )}
                      </span>
                    </div>
                    <SelectVirtualEvent
                      venue={{
                        id: initialValues.venue?.id as string,
                        label: initialValues.venue?.name as string,
                      }}
                      onSelect={(venue) => {
                        if (venue) {
                          props.setFieldValue("providerPlaceId", venue.id);
                        }
                      }}
                    />
                    <span className={"label-text mt-1"}>
                      <button
                        type={"button"}
                        className={"link"}
                        onClick={() => props.setFieldValue("is_virtual", false)}
                      >
                        Physical venue?
                      </button>
                    </span>
                  </div>
                )}

                <TextInput label="Event Title" name="title" type="text" />
                <div className={"mb-10"}>
                  <div className={"label-text mb-1"}>Description</div>
                  <TiptapEditor
                    onUpdate={(html: string) => {
                      props.setFieldValue("description", html);
                    }}
                    content={props.values.description as string}
                  />
                </div>

                <CurrencyField />

                <div className={"flex flex-col gap-y-2 bg-gray-100 rounded"}>
                  <button
                    type={"button"}
                    onClick={() => setShowAdvancedOptions(!showAdvancedOptions)}
                  >
                    {showAdvancedOptions ? (
                      <div
                        className={
                          "flex gap-x-2 place-content-center items-center p-2"
                        }
                      >
                        <div>
                          <FaMinus />
                        </div>
                        <div>Hide Advanced Options</div>
                      </div>
                    ) : (
                      <div
                        className={
                          "flex gap-x-2 place-content-center items-center p-2"
                        }
                      >
                        <div>
                          <FaPlus />
                        </div>
                        <div>Show Advanced Options</div>
                      </div>
                    )}
                  </button>
                  {showAdvancedOptions && (
                    <div
                      className={
                        "bg-gray-100 rounded p-4 flex gap-y-2 flex-col"
                      }
                    >
                      <div>
                        <div className={"label"}>
                          <span className={"label-text"}>Event URL</span>
                        </div>
                        {props.values.id && (
                          <div className={"flex join items-center"}>
                            <div
                              className={
                                "join-item bg-gray-200 p-3 text-sm rounded"
                              }
                            >
                              https://jumpcomedy.com/e/
                            </div>
                            <div className={"w-full  join-item"}>
                              <TextInput
                                additionalClassNames={"text-sm"}
                                name={"handle"}
                              />
                            </div>
                          </div>
                        )}
                      </div>
                      <div className="form-control">
                        <div className={"label"}>
                          <span className={"label-text"}>
                            Make this event available on the web at (leave blank
                            if selling immediately)
                          </span>
                        </div>
                        <DatePicker
                          selected={props.values.availableAt}
                          showTimeSelect
                          autoComplete="off"
                          dateFormat={"MMM d, yyyy h:mm a"}
                          className={"input input-bordered"}
                          name={`availableAt`}
                          onChange={(date: any) => {
                            props.setFieldValue(`availableAt`, date);
                          }}
                        />
                      </div>
                      <SelectInput
                        label={"Created By"}
                        name={"createdByUserId"}
                        optionValueField={"id"}
                        optionDisplayField={"email"}
                        options={account.users}
                      />
                      <TextInput
                        label="External Order URL (leave blank if selling on JC)"
                        name="externalOrderUrl"
                      />
                      <TextInput
                        label="Low Inventory Message (displays in widgets)"
                        name="lowInventoryMessage"
                      />
                      <CheckboxInput
                        defaultChecked={props.values.isTaxable}
                        label={"Is Taxable?"}
                        name={`isTaxable`}
                      />
                      <TextInput
                        textarea={true}
                        name="add_to_cart_message"
                        label={"Add to Cart Message"}
                        placeholder={
                          "This message is displayed in a popup when hitting the Add To Cart button. Leave blank to avoid showing this."
                        }
                      />

                      {account?.tradableBitsAccountId && (
                        <div className={"w-64"}>
                          <SelectInput
                            label="Allow scratch-and-win promo codes"
                            name="eligibleForContestGiveaway"
                            optionDisplayField={"name"}
                            optionValueField="id"
                            options={[
                              { id: true, name: "Allow" },
                              { id: false, name: `Don't allow` },
                            ]}
                          />
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className={"mb-3"}>
                  <a
                    className={"btn btn-accent"}
                    href={"#"}
                    onClick={(e) => {
                      e.preventDefault();
                      props.values.shows.push({ ...emptyShow });
                      setTimeout(
                        () =>
                          (window.location.href = `#show-${props.values.shows.length - 1}`),
                        300,
                      );
                      setRender((r) => r + 1);
                    }}
                  >
                    Add Another Showtime
                  </a>
                </div>
                <div className={"flex gap-2 flex-wrap"}>
                  {props.values.shows.map((show, i) => (
                    <div
                      key={i}
                      className={"rounded-xl bg-gray-200 w-full max-w-xl"}
                    >
                      <div
                        className={
                          "flex gap-x-2 text-xl p-2 bg-accent text-center items-center justify-between"
                        }
                      >
                        <a
                          className="justify-self-start align-middle inline-block"
                          href="#"
                          onClick={(e) => {
                            props.setFieldValue(
                              `shows[${i}].hideDetails`,
                              !show.hideDetails,
                            );
                            e.preventDefault();
                            setRender((r) => r + 1);
                          }}
                        >
                          {show.hideDetails ? (
                            <FaExpand className={"text-black"} />
                          ) : (
                            <FaMinimize className={"text-black"} />
                          )}
                        </a>
                        <a
                          href={"#"}
                          onClick={(e) => {
                            props.setFieldValue(
                              `shows[${i}].hideDetails`,
                              !show.hideDetails,
                            );
                            e.preventDefault();
                            setRender((r) => r + 1);
                          }}
                          id={`show-${i}`}
                        >
                          {show.variantId
                            ? toShowtime(show.startDateTime)
                            : "Create New Show"}
                        </a>

                        <div className={"flex gap-x-2"}>
                          <a
                            className="justify-self-end align-middle inline-block"
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              props.values.shows.splice(i, 1);
                              setRender((r) => r + 1);
                            }}
                          >
                            <TrashIcon className="h-5 w-5" aria-hidden="true" />
                          </a>
                          {show.id && (
                            <button
                              type={"button"}
                              onClick={() => setShowVariantInfo(show)}
                            >
                              <FaInfo className="h-5 w-5" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </div>
                      <div
                        key={i}
                        className={`p-6 flex flex-col gap-y-3 ${show.hideDetails ? "hidden" : ""}`}
                      >
                        <div className={"flex flex-col md:flex-row gap-x-2"}>
                          <div className="form-control">
                            <div className={"label"}>
                              <span className={"label-text"}>Showtime</span>
                            </div>
                            <DatePicker
                              selected={props.values.shows[i].startDateTimeDate}
                              showTimeSelect
                              autoComplete="off"
                              dateFormat={"MMM d, yyyy h:mm a"}
                              name={`shows[${i}].startDateTime`}
                              className={"input input-bordered"}
                              onChange={(date: any) =>
                                dateTimeChanged(date, props, i)
                              }
                            />
                          </div>
                          <div className={"w-full"}>
                            <TextInput
                              label={`Subtitle (optional)`}
                              name={`shows[${i}].title`}
                              type="text"
                            />
                          </div>
                        </div>
                        <div className="form-control">
                          <div className={"label"}>
                            <span className={"label-text"}>
                              Stop Selling At (optional)
                            </span>
                          </div>
                          <DatePicker
                            selected={props.values.shows[i].stopSellingAt}
                            showTimeSelect
                            autoComplete="off"
                            dateFormat={"MMM d, yyyy h:mm a"}
                            name={`shows[${i}].stopSellingAt`}
                            className={"input input-bordered"}
                            onChange={(date: any) =>
                              props.setFieldValue(
                                `shows[${i}].stopSellingAt`,
                                date,
                              )
                            }
                          />
                        </div>
                        <div className="form-control flex flex-col gap-y-2">
                          <CheckboxInput
                            defaultChecked={
                              props.values.shows[i].is_pay_what_you_like
                            }
                            value={true}
                            name={`shows[${i}].is_pay_what_you_like`}
                            label={"Pay what you like (price field is minimum)"}
                          />
                          {props.values.shows[i].is_pay_what_you_like && (
                            <TextInput
                              placeholder={"e.g., Pay What You Like or Donate"}
                              name={`shows[${i}].pay_what_you_like_label`}
                              label={"Call to Action"}
                            />
                          )}
                        </div>

                        <div className={"flex gap-x-2 items-center w-full"}>
                          <div
                            className={
                              "flex flex-col md:flex-row w-full md:items-end"
                            }
                          >
                            <div className={"w-56"}>
                              <TextInput
                                onBlur={(e: any) => {
                                  props.handleBlur(e);
                                  updateCustomerPaysPrice(
                                    props.values.isTaxable,
                                    checkboxValueToBoolean(
                                      props.getFieldProps(
                                        `shows[${i}].serviceFeeStrategy`,
                                      ),
                                      ServiceFeeStrategy.ABSORB,
                                    ),
                                    checkboxValueToBoolean(
                                      props.getFieldProps(
                                        `shows[${i}].taxStrategy`,
                                      ),
                                      TaxStrategy.ABSORB,
                                    ),
                                    i,
                                    show.variantId,
                                    e.target.value,
                                    account.id,
                                  );
                                }}
                                secondaryLabel={
                                  <div>
                                    {show.variantId && (
                                      <Link
                                        href={`/admin/events/${initialValues.id}/prices/${show.variantId}`}
                                        className={"text-xs underline mb-2"}
                                      >
                                        Customize
                                      </Link>
                                    )}
                                  </div>
                                }
                                label={
                                  <div className={"flex gap-x-2 items-center"}>
                                    <div>Price</div>
                                    <div className={"text-xs"}>
                                      {variantIndexToCustomerPaysPriceText.get(
                                        i,
                                      )}
                                    </div>
                                  </div>
                                }
                                name={`shows[${i}].price`}
                                type="text"
                              />
                            </div>
                            <div className={"flex flex-col mb-1"}>
                              <div className={"flex gap-x-2"}>
                                <div
                                  className={
                                    "text-xs mt-1 gap-x-2 flex flex-row"
                                  }
                                >
                                  <CheckboxInput
                                    onClick={(e: any) => {
                                      updateCustomerPaysPrice(
                                        props.values.isTaxable,
                                        e.target.checked,
                                        checkboxValueToBoolean(
                                          props.getFieldProps(
                                            `shows[${i}].taxStrategy`,
                                          ),
                                          TaxStrategy.ABSORB,
                                        ),
                                        i,
                                        show.variantId,
                                        show.price,
                                        account.id,
                                      );
                                    }}
                                    labelClassNames={"text-xs"}
                                    name={`shows[${i}].serviceFeeStrategy`}
                                    defaultChecked={
                                      props.values.shows[i]
                                        .serviceFeeStrategy ===
                                      ServiceFeeStrategy.ABSORB
                                    }
                                    value={TaxStrategy.ABSORB}
                                    label={`Absorb Fees`}
                                  />
                                </div>
                                <div
                                  className={
                                    "text-xs mt-1 gap-x-2 flex flex-row"
                                  }
                                >
                                  <CheckboxInput
                                    onClick={(e: any) => {
                                      updateCustomerPaysPrice(
                                        props.values.isTaxable,
                                        checkboxValueToBoolean(
                                          props.getFieldProps(
                                            `shows[${i}].serviceFeeStrategy`,
                                          ),
                                          ServiceFeeStrategy.ABSORB,
                                        ),
                                        e.target.checked,
                                        i,
                                        show.variantId,
                                        show.price,
                                        account.id,
                                      );
                                    }}
                                    labelClassNames={"text-xs"}
                                    name={`shows[${i}].taxStrategy`}
                                    defaultChecked={
                                      props.values.shows[i].taxStrategy ===
                                      TaxStrategy.ABSORB
                                    }
                                    value={TaxStrategy.ABSORB}
                                    label={`Absorb Taxes`}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-x-2">
                          <TextInput
                            label={`Sold ${props.values.shows[i].ticketsSoldCount ?? 0} of `}
                            name={`shows[${i}].originalInventoryQuantity`}
                            type="text"
                          />
                          <TextInput
                            label="Low stock alert at"
                            name={`shows[${i}].lowInventoryWarningThreshold`}
                            type="text"
                          />
                        </div>
                        {seatingCharts && seatingCharts.length !== 0 && (
                          <div className={"flex gap-x-2 items-end"}>
                            <SelectInput
                              defaultDisplay={"Select Seating Chart"}
                              name={`shows[${i}].seatingChartId`}
                              label={"Seating Chart (optional)"}
                              options={seatingCharts}
                              optionValueField={"id"}
                              optionDisplayField={"name"}
                              secondaryLabel={
                                <div>
                                  {show.seatingChartId && (
                                    <button
                                      type={"button"}
                                      className={"text-xs underline mb-2"}
                                      onClick={() =>
                                        setVariantIdForSeatingChartManagement(
                                          show.variantId,
                                        )
                                      }
                                    >
                                      Manage Seats
                                    </button>
                                  )}
                                </div>
                              }
                            />
                          </div>
                        )}
                        <div className={"flex gap-x-2 items-end"}>
                          <div>
                            <SelectInput
                              name={`shows[${i}].reminderNotificationStrategy`}
                              label={"Send 48 Hour Reminder Email"}
                              options={REMINDER_OPTIONS}
                              optionValueField={"id"}
                              optionDisplayField={"name"}
                              secondaryLabel={
                                <div>
                                  {props.values.shows[i]
                                    .reminderNotificationStrategy ===
                                    ReminderNotificationStrategy.SEND_DEFAULT && (
                                    <div>
                                      <button
                                        type={"button"}
                                        className={"link text-xs"}
                                        onClick={() =>
                                          setReminderMessageIndex(i)
                                        }
                                      >
                                        Customize
                                      </button>
                                      <EditReminderMessage
                                        show={reminderMessageIndex === i}
                                        defaultValue={
                                          props.values.shows[i].reminderMessage
                                        }
                                        onSave={(message: string) => {
                                          props.setFieldValue(
                                            `shows[${i}].reminderMessage`,
                                            message,
                                          );
                                          setReminderMessageIndex(-1);
                                        }}
                                        onCancel={() =>
                                          setReminderMessageIndex(-1)
                                        }
                                      />
                                    </div>
                                  )}
                                </div>
                              }
                            />
                          </div>
                        </div>
                        <div className={"form-control"}>
                          <div className={"label"}>
                            <span className={"label-text"}>
                              Headliner (optional)
                            </span>
                          </div>
                          <DropdownMultipleCombobox
                            key={Math.random()}
                            participants={participants}
                            onCreateOption={(e) => {
                              setNewParticipantType("headliner");
                              setShowNewParticipantModal(true);
                              setNewParticipantShowIndex(i);
                              props.values.participantName = e;
                            }}
                            onChange={async (
                              val: any,
                              actionMeta: ActionMeta<Participant>,
                            ) => {
                              show.headliners = val;
                              await checkIfParticipantBioIsEligibleToBeAddedToDescription(
                                actionMeta,
                              );
                            }}
                            defaultValues={show.headliners}
                          />
                        </div>
                        <div className={"form-control"}>
                          <div className={"label"}>
                            <span className={"label-text"}>
                              Comics (optional)
                            </span>
                          </div>
                          <DropdownMultipleCombobox
                            key={Math.random()}
                            participants={participants}
                            onCreateOption={(e) => {
                              setNewParticipantType("comic");
                              setShowNewParticipantModal(true);
                              setNewParticipantShowIndex(i);
                              props.values.participantName = e;
                            }}
                            onChange={async (
                              val: any,
                              actionMeta: ActionMeta<Participant>,
                            ) => {
                              show.participants = val;
                              await checkIfParticipantBioIsEligibleToBeAddedToDescription(
                                actionMeta,
                              );
                            }}
                            defaultValues={show.participants}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div
                  className={`modal ${showNewParticipantModal ? "modal-open" : ""}`}
                >
                  <div className="modal-box">
                    <h3 className="font-bold text-lg">Create Comic</h3>
                    <div className="py-4">
                      <TextInput
                        label="Comic Name"
                        name="participantName"
                        type="text"
                      />
                      <TextInput
                        label="Comic Email"
                        name="participantEmail"
                        type="text"
                      />
                    </div>
                    <div className={"pb-3 text-gray-500"}>
                      We will email the comic and invite them to setup a
                      profile.
                    </div>
                    <div className="modal-action">
                      <button
                        type={"button"}
                        className="btn btn-ghost"
                        onClick={(e) => setShowNewParticipantModal(false)}
                      >
                        Cancel
                      </button>
                      <button
                        type={"button"}
                        className={"btn btn-primary"}
                        onClick={(e) => createParticipant(props.values)}
                      >
                        Create
                      </button>
                    </div>
                  </div>
                </div>
                {participantWhoseProfileCanBeAddedToDescription && (
                  <div
                    className={`modal ${participantWhoseProfileCanBeAddedToDescription ? "modal-open" : ""}`}
                  >
                    <div className="modal-box">
                      <h3 className="font-bold text-lg">
                        Add{" "}
                        {participantWhoseProfileCanBeAddedToDescription.name}
                        &apos;s bio to show description?
                      </h3>
                      <div className="py-4"></div>
                      <div className={"pb-3 text-gray-500"}>
                        {participantWhoseProfileCanBeAddedToDescription.profile}
                      </div>
                      <div className="modal-action">
                        <button
                          type={"button"}
                          className="btn btn-ghost"
                          onClick={(e) =>
                            setParticipantWhoseProfileCanBeAddedToDescription(
                              undefined,
                            )
                          }
                        >
                          Cancel
                        </button>
                        <button
                          type={"button"}
                          className={"btn btn-primary"}
                          onClick={(e) => {
                            props.setFieldValue(
                              "description",
                              props.values.description +
                                "\n\n" +
                                participantWhoseProfileCanBeAddedToDescription.profile,
                            );
                            setParticipantWhoseProfileCanBeAddedToDescription(
                              undefined,
                            );
                          }}
                        >
                          Add to Show Description
                        </button>
                      </div>
                    </div>
                  </div>
                )}
                <ToastContainer />
              </div>

              <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 max-w-lg">
                <EventPreviewLinks
                  handle={initialValues.handle as string}
                  id={initialValues.id}
                />
                <UpdateProductThumbnail formProps={props} />
              </div>
            </div>
            <div className="my-3">
              <button
                className="btn btn-primary w-full md:w-auto mb-40"
                type="submit"
              >
                {submitting ? "Submitting..." : submitButtonText}
              </button>
            </div>
          </Form>
        )}
      </Formik>

      {variantIdForSeatingChartManagement && (
        <VariantSeatingManager
          onClose={() => setVariantIdForSeatingChartManagement("")}
          variantId={variantIdForSeatingChartManagement}
        />
      )}

      {showVariantInfo && (
        <dialog id="my_modal_1" className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg">Info</h3>
            <table className={"table"}>
              <tbody>
                <tr>
                  <th>Show ID</th>
                  <td>
                    <div className={"flex items-center gap-x-2"}>
                      <div>{showVariantInfo.id}</div>
                      <button
                        type={"button"}
                        onClick={() => {
                          navigator.clipboard.writeText(
                            showVariantInfo.id as string,
                          );
                          toast.success("Copied Show ID!", toastOptions);
                        }}
                      >
                        <FaCopy />
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>

            <div className="modal-action">
              <form method="dialog">
                {/* if there is a button in form, it will close the modal */}
                <button
                  type={"button"}
                  onClick={() => setShowVariantInfo(undefined)}
                  className="btn"
                >
                  Close
                </button>
              </form>
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}
