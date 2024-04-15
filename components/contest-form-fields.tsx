import { useGetGamesQuery } from "../store/apiSlice";
import { Form, Formik } from "formik";
import { TextInput } from "./forms/text-input";
import Button from "./forms/button";
import * as React from "react";
import { useState } from "react";
import { SelectInput } from "./forms/select-input";
import Contest from "./contest";

type ContestFormFieldsProps = {
  initialValues: ContestValues;
  onSubmit: (values: ContestValues) => void;
  submitButtonText: string;
};

export type ContestValues = {
  id?: string;
  name: string;
  description: string;
  prizeDescription: string;
  accountId: string;
  winProbability: number;
  gameId: string;
  subscribedLostText: string;
  subscribedWonText: string;
  notSubscribedLostText: string;
  notSubscribedWonText: string;
};

export default function ContestFormFields(formProps: ContestFormFieldsProps) {
  const { data: games } = useGetGamesQuery();
  const [previewValues, setPreviewValues] = useState<ContestValues>(
    formProps.initialValues,
  );

  const preview = (values: ContestValues) => {
    setPreviewValues(values);
  };

  if (!games) return <div>Loading...</div>;
  return (
    <div className={"flex flex-row gap-x-6"}>
      <div className={"flex flex-col w-1/2"}>
        <Formik
          enableReinitialize={true}
          initialValues={formProps.initialValues}
          onSubmit={formProps.onSubmit}
        >
          {(props) => (
            <Form className={"flex flex-col gap-y-6"}>
              <TextInput label={"Name"} name={"name"} />
              <TextInput
                textarea={true}
                label={"Description"}
                name={"description"}
              />
              {!previewValues.id && (
                <SelectInput
                  defaultDisplay={"Select a Game"}
                  defaultDisplayValue={""}
                  label="Game"
                  name="gameId"
                  options={games}
                  optionValueField={"id"}
                  optionDisplayField={"name"}
                />
              )}
              <TextInput
                label={"Win Probability (%)"}
                name={"winProbability"}
              />
              <TextInput
                label={"Guaranteed Prize Description (leave blank if none)"}
                name={"prizeDescription"}
              />
              <div className={"divider text-lg"}>Customer Messages</div>
              <p>
                The below messages are seen by the customer on the screen after
                they complete the contest.
              </p>
              <TextInput
                textarea={true}
                label={
                  "Message for people who subscribed and lost the contest."
                }
                name={"subscribedLostText"}
              />
              <TextInput
                textarea={true}
                label={"Message for people who subscribed and won the contest."}
                name={"subscribedWonText"}
              />
              <TextInput
                textarea={true}
                label={
                  "Message for people who did not subscribe and won the contest."
                }
                name={"notSubscribedWonText"}
              />
              <TextInput
                textarea={true}
                label={
                  "Message for people who did not subscribe and lost the contest."
                }
                name={"notSubscribedLostText"}
              />
              <div className={"flex flex-row gap-4"}>
                <Button
                  onClick={() => preview(props.values)}
                  type="button"
                  className="btn btn-ghost"
                >
                  Preview
                </Button>
                <Button type="submit">{formProps.submitButtonText}</Button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
      <div className={"p-5"}>
        <div className={"font-bold text-sm mb-6"}>
          This is a preview of what the customer will see. You can use the
          &apos;Preview&apos; button at the bottom of the screen to refresh this
          view.
        </div>

        <div className={"bg-gray-100 p-10 rounded-xl"}>
          <Contest values={previewValues} />
        </div>
      </div>
    </div>
  );
}
