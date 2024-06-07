"use client";
import { useSelector } from "react-redux";
import { selectAccount } from "@store/account-slice";
import {
  CreateContestRequest,
  useCreateContestMutation,
  useGetGamesQuery,
} from "@store/adsSlice";
import { useErrorHandler } from "@hooks/error-handler";
import { Form, Formik } from "formik";
import React from "react";
import { TextInput } from "./forms/text-input";
import { SelectInput } from "@components/forms/select-input";

export default function CreateContest({
  onCancel,
  onSuccess,
}: {
  onCancel: () => void;
  onSuccess: (contest_id: number) => void;
}) {
  const account = useSelector(selectAccount);
  const { data: games } = useGetGamesQuery();

  const [createContest] = useCreateContestMutation();

  const handleCreateContest = useErrorHandler(
    async (values: CreateContestRequest) => {
      const result = await createContest({
        ...values,
        game_id: Number(values.game_id),
      }).unwrap();
      onSuccess(result.id);
    },
    { successMessage: "Contest created" },
  );
  if (!account || !games) return <div>Loading...</div>;
  return (
    <>
      <dialog className="modal modal-open">
        <div className="modal-box">
          <h3 className="font-bold text-lg">Create Prize</h3>
          <p className="py-4">Fill out the following fields:</p>

          <Formik
            onSubmit={handleCreateContest}
            initialValues={{
              name: "",
              account_id: account.id,
              game_id: games[0].id,
            }}
          >
            {(props) => (
              <Form className={"flex flex-col gap-y-4"}>
                <TextInput name={"name"} label={"Name"} />
                <SelectInput
                  name={"game_id"}
                  label={"Game"}
                  options={games}
                  optionValueField={"id"}
                  optionDisplayField={"name"}
                />
                <div className="modal-action">
                  {/* if there is a button in form, it will close the modal */}
                  <button type={"button"} className="btn" onClick={onCancel}>
                    Close
                  </button>
                  <button className={"btn btn-primary"}>Create</button>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </dialog>
    </>
  );
}
