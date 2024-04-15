"use client";
import { ContestValues } from "./contest-form-fields";
import { PageName } from "./page-name";
import { Form, Formik } from "formik";
import { TextInput } from "./forms/text-input";
import { CheckboxInput } from "./forms/checkbox-input";
import Link from "next/link";
import Button from "./forms/button";
import { useRef, useState } from "react";
import { ToastContainer } from "react-toastify";
import { useCreateContestEntryMutation } from "../store/apiSlice";
import { ContestEntry, LocationResult } from "../models/models";
import ContestGames from "./contest-games";
import useLocationInfo from "../hooks/location-info";
import { useToastErrorHandler } from "../hooks/toast-error-handler";

type ContestProps = {
  values: ContestValues;
};

type ToSValues = {
  subscribed: boolean;
  termsOfService: boolean;
  locationInfo?: LocationResult;
};

export type ContestFormValues = ContestValues & ToSValues;
export default function Contest({ values }: ContestProps) {
  const [showTos, setShowTos] = useState(false);
  const [createContestEntry] = useCreateContestEntryMutation();
  const [contestEntry, setContestEntry] = useState<ContestEntry>();
  const locationInfo = useLocationInfo();
  const submitForm = useToastErrorHandler(async (values: ContestFormValues) => {
    values.locationInfo = locationInfo;
    const contestEntry = await createContestEntry(values).unwrap();
    setContestEntry(contestEntry);
  });

  return (
    <div>
      <PageName title={values.name} />
      {!contestEntry && <p className={"mb-6"}>{values.description}</p>}
      <ToastContainer />
      {!contestEntry && (
        <Formik
          initialValues={{
            ...values,
            name: "",
            subscribed: false,
            termsOfService: false,
          }}
          onSubmit={submitForm}
        >
          {(props) => (
            <Form className={"flex flex-col gap-y-6"}>
              <TextInput name={"name"} label={"Name"} />
              <TextInput name={"email"} label={"Email"} />
              <div>
                <CheckboxInput
                  name={"termsOfService"}
                  label={
                    <span>
                      I agree to the{" "}
                      <Link
                        className={"underline"}
                        href={"#"}
                        onClick={(e: any) => {
                          e.preventDefault();
                          setShowTos(true);
                        }}
                      >
                        terms of game play
                      </Link>{" "}
                      <span className={"text-gray-500 text-xs"}>
                        (very brief, read without leaving page)
                      </span>
                    </span>
                  }
                />
              </div>
              <div>
                <CheckboxInput
                  name={"subscribed"}
                  label={`${values.prizeDescription ? values.prizeDescription : ""} Send me an occasional email about comedy events relevant to me.`}
                />
              </div>
              <div className={"text-center"}>
                <Button>
                  <div className={"w-52"}>Play</div>
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      )}

      <dialog
        className={`${showTos ? "modal-open" : ""} modal modal-bottom sm:modal-middle  text-xs`}
      >
        <form method="dialog" className="modal-box">
          <div className={"flex flex-row gap-x-6 justify-evenly"}>
            <h3 className="font-bold text-xl">Terms of Game Play</h3>
            <button
              type={"button"}
              onClick={() => setShowTos(false)}
              className="btn btn-secondary btn-md"
            >
              Close
            </button>
          </div>
          <ol className={"list-decimal ml-4"}>
            <li className={"py-2"}>
              <strong>Randomness:</strong> Winners are randomly determined by
              Jump Comedy
            </li>
            <li className={"py-2"}>
              <strong>Prizes:</strong> Prizes are supplied and managed by the
              venue/promoter
            </li>
          </ol>
        </form>
      </dialog>

      {contestEntry && contestEntry.contest.contestGames.length !== 0 && (
        <ContestGames contestEntry={contestEntry} />
      )}
    </div>
  );
}
