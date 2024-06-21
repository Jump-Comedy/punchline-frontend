import { useGetContestQuery, useGetGameQuery } from "@store/adsSlice";
import { Form, Formik } from "formik";
import React from "react";
import { useErrorHandler } from "@hooks/error-handler";
import { SelectInput } from "@components/forms/select-input";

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
              onSubmit={(values: { base_color: string }) => {
                handleSave({
                  fields: {
                    base_color: { value: values.base_color },
                  },
                });
              }}
              initialValues={{
                base_color: contest.game_config.fields?.base_color?.value,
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
