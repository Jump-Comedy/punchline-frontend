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
        <div className={"w-32"}>
          <TextInput name={"bid_amount"} label={"Bid Amount"} />
        </div>
      </div>
    </div>
  );
}
