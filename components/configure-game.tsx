import { useGetContestQuery, useGetGameQuery } from "@store/adsSlice";
import { Form, Formik } from "formik";
import React from "react";
import { useErrorHandler } from "@hooks/error-handler";
import { SelectInput } from "@components/forms/select-input";
import { TextInput } from "@components/forms/text-input";

type ConfigureGameProps = {
  game_id: number;
  contest_id: number;
  onSave: (values: any) => void;
  onCancel: () => void;
};
export default function ConfigureGame({
  contest_id,
  game_id,
  onSave,
  onCancel,
}: ConfigureGameProps) {
  const { data: game } = useGetGameQuery(game_id);
  const { data: contest } = useGetContestQuery(contest_id);
  const handleSave = useErrorHandler(async (values) => {
    onSave(values);
  });

  if (!game || !contest) return <div>Loading...</div>;

  return (
    <dialog className="modal modal-open">
      <div className="modal-box">
        {game.identifier === "spin-wheel" && (
          <div>
            <Formik
              onSubmit={(values: {
                base_color: string;
                losing_labels: string;
              }) => {
                handleSave({
                  fields: {
                    base_color: { value: values.base_color },
                    losing_labels: { value: values.losing_labels },
                  },
                });
              }}
              initialValues={{
                base_color: contest.game_config.fields?.base_color?.value,
                losing_labels: contest.game_config.fields?.losing_labels?.value,
              }}
            >
              <Form>
                <div className={"flex flex-col gap-y-6"}>
                  <SelectInput
                    defaultDisplayValue={""}
                    defaultDisplay={"Select a Color Theme"}
                    name={"base_color"}
                    options={["green", "blue", "yellow", "red"]}
                  />
                  <TextInput
                    label={"Losing Labels (one per line, up to 4)"}
                    name={"losing_labels"}
                    textarea={true}
                  />
                </div>
                <div className={"modal-action"}>
                  <button className={"btn"} type="button" onClick={onCancel}>
                    Cancel
                  </button>
                  <button className={"btn btn-primary"} type={"submit"}>
                    Save
                  </button>
                </div>
              </Form>
            </Formik>
          </div>
        )}
      </div>
    </dialog>
  );
}
