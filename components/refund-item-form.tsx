import { Form, Formik, FormikProps } from "formik";
import { formatAmount } from "../utils/price";
import { ItemServiceFeeInfo } from "../models/models";
import { SelectInput } from "./forms/select-input";
import React, { useEffect, useState } from "react";
import { LineItem, Order, ReturnItem } from "@medusajs/medusa";
import { addError, addSuccess } from "../store/messages-slice";
import { useMedusa } from "../hooks/medusa";
import { useAppDispatch } from "../store/store";
import { formatDate } from "@jumpcomedy/utils";

type RefundValues = {
  refundQuantity: number;
  refundServiceFee: boolean;
  itemId: string;
  refundAmount: number;
  serviceFeeRefundAmount: number;
  itemTotal: number;
};

const unitTax = (item: LineItem, order: Order) => {
  const serviceFeeInfo = order.metadata.serviceFeeInfo as ItemServiceFeeInfo[];
  if (serviceFeeInfo) {
    const serviceFeeItem = serviceFeeInfo.find((sfi) => sfi.itemId === item.id);
    if (serviceFeeItem && item.tax_total) {
      return item.unit_price * serviceFeeItem.taxRate;
    } else {
      return 0;
    }
  }
  // old way before stuff was stored in metadata
  return (
    (item.unit_price / (order.subtotal + order?.shipping_total)) *
    (order.tax_total !== null ? order.tax_total : 0)
  );
};

const itemTax = (item: LineItem) => {
  return item.tax_total ? item.tax_total / item.quantity : 0;
};

function getServiceFeePerItem(itemId: string, info: ItemServiceFeeInfo[]) {
  const serviceFeeInfo = info.find((i) => i.itemId === itemId);
  if (serviceFeeInfo) {
    return serviceFeeInfo.amount;
  }
  return 0;
}

const serviceFeeIncludingTaxPerItem = (itemId: string, order: Order) => {
  const serviceFeeInfo = order.metadata.serviceFeeInfo as ItemServiceFeeInfo[];
  if (serviceFeeInfo) {
    const serviceFeeItem = serviceFeeInfo.find((sfi) => sfi.itemId === itemId);
    if (serviceFeeItem) {
      return serviceFeeItem.amount * (1 + serviceFeeItem.taxRate);
    }
  }
  throw new Error("Could not get service fee info");
};

function updateRefundAmount(
  props: FormikProps<RefundValues>,
  item: LineItem,
  order: Order,
) {
  const itemRefundableIncludingTax =
    item.unit_price * props.values.refundQuantity +
    unitTax(item, order) * props.values.refundQuantity;
  const serviceFeeIncludingTax = props.values.refundServiceFee
    ? serviceFeeIncludingTaxPerItem(item.id, order) *
      props.values.refundQuantity
    : 0;
  props.setFieldValue("serviceFeeRefundAmount", serviceFeeIncludingTax);
  const refundAmount = Math.ceil(
    Math.min(
      order.refundable_amount,
      itemRefundableIncludingTax + serviceFeeIncludingTax,
    ),
  );
  props.setFieldValue("refundAmount", refundAmount);
}

export default function RefundItemForm({
  item,
  order,
  returnItem,
}: {
  item: LineItem;
  order: Order;
  returnItem?: ReturnItem;
}) {
  const { medusa } = useMedusa();
  const dispatch = useAppDispatch();

  const [issuingRefundIndicator, setIssuingRefundIndicator] = useState(false);
  const [refundServiceFeeOptions, setRefundServiceFeeOptions] = useState([
    { id: true, name: "Yes" },
    { id: false, name: "No" },
  ]);

  const refund = async (values: RefundValues) => {
    if (!order) return;
    if (!values.refundQuantity) {
      dispatch(addError("You must select a quantity to refund."));
      return;
    }
    setIssuingRefundIndicator(true);
    const returnItems = [
      {
        quantity: values.refundQuantity,
        item_id: values.itemId,
      },
    ];
    try {
      const claimItems = [
        {
          quantity: values.refundQuantity,
          item_id: values.itemId,
          reason: "other",
        },
      ];
      if (!returnItem) {
        await medusa.admin.orders.createClaim(order.id, {
          // @ts-ignore
          claim_items: claimItems,
          type: "refund",
          no_notification: false,
          refund_amount: values.refundAmount,
          metadata: {
            serviceFeeRefunded: values.serviceFeeRefundAmount,
          },
        });
      }

      if (returnItem) {
        await medusa.admin.returns.receive(returnItem.return_id, {
          items: returnItems,
          refund: values.refundAmount,
        });
      } else {
        await medusa.admin.orders.requestReturn(order.id, {
          receive_now: true,
          no_notification: true,
          items: returnItems,
          refund: values.refundAmount,
        });
      }
      dispatch(addSuccess("Refund successfully processed."));
    } catch (e: any) {
      dispatch(addError(e.data.error));
      window.scrollTo(0, 0);
    }
    setIssuingRefundIndicator(false);
  };

  useEffect(() => {
    if (returnItem) {
      setRefundServiceFeeOptions((options) => {
        const newOptions = structuredClone(options);
        newOptions.unshift({ id: false, name: "Select" });
        return newOptions;
      });
    }
  }, [returnItem]);

  return (
    <React.Fragment key={item.id}>
      <Formik
        initialValues={{
          itemId: item.id,
          refundServiceFee: false,
          refundQuantity: returnItem ? returnItem.requested_quantity : 0,
          refundAmount: 0,
          serviceFeeRefundAmount: 0,
          itemTotal: item.total ? item.total : 0,
        }}
        onSubmit={refund}
      >
        {(props) => (
          <Form>
            <>
              <div
                className={
                  "items-center grid gap-4 grid-cols-2 max-w-md bg-gray-50 p-4 border-2 border-gray-200 rounded-xl"
                }
              >
                <div className={"col-span-2"}>
                  <div className={"text-lg font-bold"}>
                    {item.variant.product.title}
                  </div>
                  <div className={"text-gray-500"}>
                    {formatDate(item.variant.startsAt)}
                  </div>
                </div>

                <div>Price/Item</div>
                <div>
                  {" "}
                  {formatAmount(order?.currency_code, item.unit_price)}
                </div>

                <div>Tax/Item</div>
                <div> {formatAmount(order?.currency_code, itemTax(item))} </div>

                <>
                  {order?.metadata.serviceFeeInfo && (
                    <>
                      <div className={"flex flex-col"}>Service Fee/Item</div>
                      <div>
                        {formatAmount(
                          order?.currency_code,
                          item.total
                            ? getServiceFeePerItem(
                                item.id,
                                order?.metadata
                                  .serviceFeeInfo as ItemServiceFeeInfo[],
                              )
                            : 0,
                        )}
                      </div>
                      <div className={"flex flex-col"}>
                        <div>Refund Service Fee</div>
                        <div
                          className="flex tooltip tooltip-top"
                          data-tip="Don't refund service fee if the customer asked you for a refund. If you are trying to cancel a show and want to refund everything, click on 'Cancel and Refund Show'"
                        >
                          <div className={"text-xs text-gray-500"}>
                            For sure, read this
                          </div>
                        </div>
                      </div>
                      <div>
                        <SelectInput
                          optionDisplayField={"name"}
                          optionValueField={"id"}
                          name={`refundServiceFee`}
                          options={refundServiceFeeOptions}
                          onChange={(e: any) => {
                            props.handleChange(e);
                            props.values.refundServiceFee =
                              e.target.value === "true";
                            props.setFieldValue(
                              "refundServiceFee",
                              e.target.value === "true",
                            );
                            updateRefundAmount(props, item, order);
                          }}
                        />
                      </div>
                    </>
                  )}
                </>

                <div>Items to Refund</div>
                <div>
                  {returnItem ? returnItem.requested_quantity : ""}
                  {!returnItem && item.fulfilled_quantity && (
                    <>
                      <SelectInput
                        name={`refundQuantity`}
                        onChange={(e: any) => {
                          props.handleChange(e);
                          props.values.refundQuantity = Number(e.target.value);
                          props.setFieldValue(
                            "refundQuantity",
                            Number(e.target.value),
                          );
                          updateRefundAmount(props, item, order);
                        }}
                        options={Array.from(
                          Array(
                            item.fulfilled_quantity -
                              (item.returned_quantity
                                ? item.returned_quantity
                                : 0) +
                              1,
                          ),
                          (e, i) => i,
                        )}
                      />
                    </>
                  )}
                </div>

                <div></div>
                <div>
                  {(props.values.refundAmount !== 0 ||
                    props.values.itemTotal === 0) && (
                    <button
                      type="submit"
                      className={`btn btn-primary ${issuingRefundIndicator ? "btn-disabled" : ""}`}
                    >
                      {issuingRefundIndicator
                        ? "Issuing Refund..."
                        : `Refund ${formatAmount(order?.currency_code, props.values.refundAmount)}`}
                    </button>
                  )}
                  {props.values.refundAmount === 0 &&
                    props.values.itemTotal !== 0 && (
                      <button disabled className={"btn disabled"}>
                        Refund
                      </button>
                    )}
                </div>
              </div>
            </>
          </Form>
        )}
      </Formik>
    </React.Fragment>
  );
}
