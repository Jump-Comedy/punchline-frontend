"use client";
import { useAddDiscountByProductIdMutation } from "../store/apiSlice";
import * as React from "react";
import {
  DiscountFormFields,
  DiscountValues,
  multiplyDiscountAmountsBy100,
} from "./discount-form-fields";
import { FormModes } from "../models/models";
import { useSelector } from "react-redux";
import { selectAccount } from "../store/account-slice";
import { useToastErrorHandler } from "../hooks/toast-error-handler";

type AddDiscountProps = {
  productId?: string;
  onClose: () => void;
  onComplete: () => void;
};
export function AddDiscount({
  onComplete,
  onClose,
  productId,
}: AddDiscountProps) {
  const account = useSelector(selectAccount);
  const [addDiscountByProductId] = useAddDiscountByProductIdMutation();

  const createDiscount = useToastErrorHandler(
    async (values: DiscountValues) => {
      if (
        values.applyToCollection &&
        account?.collection.id &&
        values.rule.conditions &&
        values.rule.conditions.length !== 0
      ) {
        values.rule.conditions[0].products = undefined;
        values.rule.conditions[0].product_collections = [
          account?.collection.id,
        ];
      }
      const newValues = multiplyDiscountAmountsBy100(values);
      if (!newValues.usage_limit) {
        newValues.usage_limit = null;
      } else {
        newValues.usage_limit = Number(newValues.usage_limit);
      }
      newValues.metadata = {
        usage_count_strategy: newValues.usage_count_strategy,
        variant_ids: newValues.variant_ids,
      };
      newValues.usage_count_strategy = undefined;
      newValues.applyToCollection = undefined;
      newValues.variant_ids = undefined;

      await addDiscountByProductId(newValues).unwrap();
      onComplete();
      onClose();
    },
    "Promo code added",
  );
  if (!account) return <></>;
  return (
    <DiscountFormFields
      productId={productId}
      mode={FormModes.CREATE}
      onClose={onClose}
      onSubmit={createDiscount}
      initialValues={{
        usage_count_strategy: "order",
        applyToCollection: !productId,
        code: "",
        regions: [],
        usage_limit: null,
        rule: {
          type: "percentage",
          allocation: "item",
          value: 10,
          conditions: productId
            ? [{ operator: "in", products: [productId] }]
            : [
                {
                  operator: "in",
                  product_collections: [account.collection.id],
                },
              ],
        },
      }}
      submitButtonText={"Create Promo Code"}
    />
  );
}
