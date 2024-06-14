import {
  useLazyGetDiscountQuery,
  useUpdateDiscountMutation,
} from "../store/apiSlice";
import * as React from "react";
import { useEffect, useState } from "react";
import {
  DiscountFormFields,
  DiscountValues,
  multiplyDiscountAmountsBy100,
} from "./discount-form-fields";
import { isDiscount } from "../guards/isDiscount";
import { FormModes } from "../models/models";
import { toast } from "react-toastify";
import { toastOptions } from "../utils/toast-options";

type EditDiscountProps = {
  productId?: string;
  discountId: string;
  onClose: () => void;
  onComplete: () => void;
};
export function EditDiscount({
  onComplete,
  onClose,
  discountId,
  productId,
}: EditDiscountProps) {
  const [updateDiscount] = useUpdateDiscountMutation();
  const [getDiscount] = useLazyGetDiscountQuery();
  const [initialValues, setInitialValues] = useState<DiscountValues>();

  useEffect(() => {
    const load = async () => {
      const discount = (await getDiscount(discountId)).data;
      if (isDiscount(discount)) {
        setInitialValues({
          usage_count_strategy: discount.metadata?.usage_count_strategy
            ? (discount.metadata.usage_count_strategy as string)
            : "order",
          variant_ids: discount.metadata?.variant_ids as string[],
          code: discount.code,
          regions: [discount.regions[0].id],
          usage_limit: discount.usage_limit,
          starts_at: discount.starts_at
            ? new Date(discount.starts_at)
            : undefined,
          ends_at: discount.ends_at ? new Date(discount.ends_at) : undefined,
          rule: {
            id: discount.rule.id,
            allocation: discount.rule.allocation,
            type: discount.rule.type,
            value:
              discount.rule.type === "fixed"
                ? discount.rule.value / 100
                : discount.rule.value,
          },
        });

        //   }
      }
    };
    load();
  }, [getDiscount, discountId]);

  const updateDiscountHandler = async (values: DiscountValues) => {
    try {
      const newValues = multiplyDiscountAmountsBy100(values);
      if (!newValues.usage_limit) {
        newValues.usage_limit = null;
      } else {
        newValues.usage_limit = Number(newValues.usage_limit);
      }
      const { type, ...ruleWithoutType } = newValues.rule;
      newValues.rule = ruleWithoutType;
      newValues.metadata = {
        usage_count_strategy: newValues.usage_count_strategy,
        variant_ids: newValues.variant_ids,
      };
      newValues.usage_count_strategy = undefined;
      newValues.variant_ids = undefined;
      await updateDiscount({ body: newValues, discountId }).unwrap();
      toast.success(`Promo code updated`, toastOptions);
      onComplete();
      onClose();
    } catch (e: any) {
      toast.warning(`Promo code could not be updated`, toastOptions);
    }
  };
  if (!initialValues) return <div>Loading...</div>;
  return (
    <DiscountFormFields
      productId={productId}
      mode={FormModes.UPDATE}
      onClose={onClose}
      onSubmit={updateDiscountHandler}
      initialValues={initialValues as DiscountValues}
      submitButtonText={"Update Promo Code"}
    />
  );
}
