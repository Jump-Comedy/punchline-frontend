import { Form, Formik } from "formik";
import { TextInput } from "@components/forms/text-input";
import { SelectInput } from "@components/forms/select-input";
import * as React from "react";
import { useEffect, useState } from "react";
import SubmitCancelActions from "@components/submit-cancel-actions";
import { useErrorHandler } from "@hooks/error-handler";
import {
  SaveContestDiscountCodeRequest,
  useCreateContestDiscountCodeMutation,
  useGetContestQuery,
  useLazyGetContestDiscountCodeQuery,
  useUpdateContestDiscountCodeMutation,
} from "@store/adsSlice";
import { ContestDiscountCode } from "@models/models";
import CurrencyField from "@components/forms/currency-field";
import DiscountAllocationField from "@components/forms/discount-allocation-field";
import { CONTEST_DISCOUNT_CODE_RULES } from "@utils/reference";

type ContestDiscountCodeForm = {
  onSuccess: () => void;
  onClose: () => void;
  contest_id: number;
  contest_discount_code_id?: number;
};
export default function ContestDiscountCodeForm({
  contest_id,
  contest_discount_code_id,
  onSuccess,
  onClose,
}: ContestDiscountCodeForm) {
  const [submitting, setSubmitting] = useState(false);
  const [contestDiscountCode, setContestDiscountCode] =
    useState<ContestDiscountCode>();
  const [create] = useCreateContestDiscountCodeMutation();
  const [update] = useUpdateContestDiscountCodeMutation();
  const [get] = useLazyGetContestDiscountCodeQuery();
  const handleSubmit = useErrorHandler(
    async (values: SaveContestDiscountCodeRequest) => {
      const new_values = { ...values };
      if (new_values.discount_type === "fixed") {
        new_values.discount_value = new_values.discount_value * 100;
      }
      setSubmitting(true);
      if (contest_discount_code_id) {
        await update(new_values).unwrap();
      } else {
        await create(new_values).unwrap();
      }
      setSubmitting(false);
      onSuccess();
    },
    {
      successMessage: "Successfully saved",
      onErrorHandler: () => setSubmitting(false),
    },
  );
  const { data: contest } = useGetContestQuery(contest_id);

  useEffect(() => {
    if (!contest_discount_code_id) return;
    get(contest_discount_code_id).then((r) => setContestDiscountCode(r.data));
  }, [contest_discount_code_id]);

  if (!contest || (contest_discount_code_id && !contestDiscountCode))
    return <></>;
  return (
    <div className={"modal modal-open"}>
      <div className={"modal-box"}>
        <Formik
          initialValues={
            contestDiscountCode
              ? {
                  id: contestDiscountCode.id,
                  name: contestDiscountCode.name,
                  description: contestDiscountCode.description,
                  discount_type: contestDiscountCode.discount_type,
                  discount_value:
                    contestDiscountCode.discount_type === "fixed"
                      ? contestDiscountCode.discount_value / 100
                      : contestDiscountCode.discount_value,
                  reason: contestDiscountCode.reason,
                  quantity: contestDiscountCode.quantity,
                  currency_code: contestDiscountCode.currency_code,
                  contest_id: contest_id,
                  discount_allocation: contestDiscountCode.discount_allocation,
                  discount_code_prefix:
                    contestDiscountCode.discount_code_prefix,
                  eligibility_rule: contestDiscountCode.eligibility_rule,
                }
              : {
                  discount_type: "percentage",
                  description: "You've won some tickets!",
                  discount_value: 10,
                  name: "",
                  reason: "marketing-opt-in",
                  quantity: 1,
                  contest_id: contest_id,
                  currency_code: "cad",
                  discount_allocation: "total",
                  discount_code_prefix: "",
                  eligibility_rule: "no-limit",
                }
          }
          onSubmit={handleSubmit}
        >
          {(props) => (
            <Form className={"flex flex-col gap-y-3"}>
              <TextInput name={"name"} label={"Name (only you see this)"} />
              <SelectInput
                label="When to give away promo code?"
                className="select w-full select-bordered"
                name="reason"
                options={[
                  {
                    id: "marketing-opt-in",
                    description: "When user opts into marketing",
                  },
                  { id: "any-prize", description: "When any prize is won" },
                  {
                    id: "specific-prize",
                    description: "When a specific prize is won",
                  },
                ]}
                optionDisplayField={"description"}
                optionValueField={"id"}
              />
              {props.values.reason === "specific-prize" && (
                <SelectInput
                  defaultDisplayValue={""}
                  defaultDisplay={"Select a Prize"}
                  label="Prize"
                  className="select w-full select-bordered"
                  name="prize_id"
                  optionDisplayField={"name"}
                  optionValueField={"id"}
                  options={contest.prizes}
                />
              )}
              <SelectInput
                defaultDisplay={"Select Rule"}
                defaultDisplayValue={""}
                label="Eligibility"
                name="eligibility_rule"
                options={CONTEST_DISCOUNT_CODE_RULES}
                optionValueField={"id"}
                optionDisplayField={"name"}
              />
              <TextInput
                name={"quantity"}
                label={"How many codes to give out?"}
              />
              <CurrencyField name={"currency_code"} />
              <TextInput
                name={"description"}
                label={"Customer Message (customer sees this if they win)"}
              />
              <TextInput name={"discount_value"} label={"Value of Discount"} />
              <DiscountAllocationField name={"discount_allocation"} />
              <SelectInput
                label="Percentage or fixed amount?"
                className="select w-full select-bordered"
                name="discount_type"
                options={["fixed", "percentage"]}
              />
              <TextInput
                name={"discount_code_prefix"}
                label={"Prefix for the promo codes that are created (optional)"}
              />
              <div className={"modal-actions"}>
                <SubmitCancelActions
                  submitLabel="Save Discount"
                  onCancel={() => onClose()}
                  submitting={submitting}
                />
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
