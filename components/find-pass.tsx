"use client";
import { Form, Formik } from "formik";
import { TextInput } from "@components/forms/text-input";
import { useErrorHandler } from "@hooks/error-handler";
import { useEmailPassLinkMutation } from "@store/adsSlice";
import { ToastContainer } from "react-toastify";
import React from "react";
import { PageNameNew } from "@components/page-name-new";
import { getBaseUrl } from "@utils/slug";

export default function FindPass() {
  const [emailPassLink] = useEmailPassLinkMutation();
  const handleSubmit = useErrorHandler(
    async (values) => {
      await emailPassLink(values).unwrap();
    },
    {
      successMessage: "Your pass link has been emailed to you.",
      showLoader: true,
    },
  );

  return (
    <>
      <PageNameNew title={"Find My Pass"} />
      <p className={"mb-4"}>
        Enter your information to have the pass emailed to you.
      </p>
      <ToastContainer />
      <Formik
        onSubmit={handleSubmit}
        initialValues={{
          email: "",
          order_display_id: "",
          base_url: getBaseUrl(),
        }}
      >
        <Form>
          <div className={"flex flex-col gap-y-4"}>
            <TextInput label="Email" name={"email"} />
            <TextInput label={"Order ID"} name={"order_display_id"} />
            <div className={"justify-center flex"}>
              <button className={"btn btn-primary"} type={"submit"}>
                Send me my pass
              </button>
            </div>
          </div>
        </Form>
      </Formik>
    </>
  );
}
