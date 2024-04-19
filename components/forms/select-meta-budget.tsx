import { useGetMetaBudgetTypesQuery } from "../../store/adsSlice";
import { RadioInput } from "./radio-input";
import { TextInput } from "./text-input";
import { FormikProps, useField } from "formik";

export default function SelectMetaBudget({
  props,
}: {
  props: FormikProps<any>;
}) {
  const { data: budgetTypes } = useGetMetaBudgetTypesQuery();

  if (!budgetTypes) return <div>Loading...</div>;
  return (
    <div className={"flex flex-col gap-y-2 p-2 bg-gray-100 w-fit"}>
      <div className={"label-text"}>Budget</div>
      <div className={"flex gap-x-2"}>
        {budgetTypes.map((b) => (
          <div key={b.key}>
            <RadioInput
              name={"budget_type"}
              value={b.id}
              label={b.description}
              defaultChecked={b.id === props.values.budget_type}
            />
          </div>
        ))}
      </div>
      <div className={"flex gap-x-2"}>
        <div className={"w-32"}>
          <TextInput name={"budget_amount"} label={"Total Amount"} />
        </div>
      </div>

      <div className={"flex flex-col gap-2"}>
        <RadioInput
          name={"bid_strategy"}
          value={"LOWEST_COST_WITHOUT_CAP"}
          defaultChecked={
            props.values.bid_strategy === "LOWEST_COST_WITHOUT_CAP"
          }
          label={"Have Facebook optimize bidding"}
        />
        <div className={"flex flex-col gap-x-2"}>
          <div>
            <RadioInput
              name={"bid_strategy"}
              defaultChecked={
                props.values.bid_strategy === "LOWEST_COST_WITH_BID_CAP"
              }
              value={"LOWEST_COST_WITH_BID_CAP"}
              label={
                "Have Facebook optimize bidding, but do not exceed my bid amount"
              }
            />
          </div>
          {props.values.bid_strategy === "LOWEST_COST_WITH_BID_CAP" && (
            <div className={"w-32"}>
              <TextInput name={"bid_amount"} label={"Bid Amount"} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
