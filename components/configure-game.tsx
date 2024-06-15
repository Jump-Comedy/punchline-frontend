import { useGetContestQuery, useGetGameQuery } from "@store/adsSlice";
import { Form, Formik } from "formik";
import React from "react";
import { TextInput } from "@components/forms/text-input";
import { useErrorHandler } from "@hooks/error-handler";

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
              onSubmit={(values: { winning_slice_label: string }) => {
                handleSave({
                  fields: {
                    winning_slice_label: { value: values.winning_slice_label },
                  },
                });
              }}
              initialValues={{
                winning_slice_label:
                  contest.game_config.fields?.winning_slice_label?.value,
              }}
            >
              <Form>
                <div className={"flex flex-col gap-y-6"}>
                  <TextInput
                    name={"winning_slice_label"}
                    label={"Winning Slice Label"}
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
