"use client";
import { Survey } from "@models/models";
import { Form, Formik } from "formik";
import { TextInput } from "./forms/text-input";
import { useErrorHandler } from "@hooks/error-handler";
import { useSubmitSurveyMutation } from "@store/apiSlice";
import { useState } from "react";
import { Message } from "./message";
import useLocationInfo from "../hooks/location-info";

export default function SurveyForm({ survey }: { survey: Survey }) {
  const [submitSurvey] = useSubmitSurveyMutation();
  const [submitted, setSubmitted] = useState(false);
  const locationInfo = useLocationInfo();
  const [submitting, setSubmitting] = useState(false);
  const submit = useErrorHandler(
    async (values) => {
      setSubmitting(true);
      await submitSurvey({
        ...values,
        locationInfo,
        surveyId: survey.id,
      }).unwrap();
      setSubmitted(true);
    },
    {
      onErrorHandler: () => {
        setSubmitting(false);
      },
    },
  );

  return (
    <div>
      {submitted ? (
        <Message
          type={"success"}
          title={"Thank you!"}
          message={"Thank you for your submission."}
        />
      ) : (
        <Formik
          initialValues={{
            answers: survey.questions.map((q) => ({ questionId: q.id })),
          }}
          onSubmit={submit}
        >
          {(props) => (
            <Form className={"flex flex-col max-w-md w-full gap-y-4"}>
              <h1 className={"text-2xl font-bold"}>{survey.title}</h1>
              <div className={"mt-2 mb-4"}>{survey.introText}</div>
              {survey.questions.map((q, idx) => (
                <div key={q.id}>
                  <TextInput label={q.text} name={`answers[${idx}].text`} />
                </div>
              ))}
              <div>
                <button disabled={submitting} className={"btn btn-primary"}>
                  Submit
                </button>
              </div>
            </Form>
          )}
        </Formik>
      )}
    </div>
  );
}
