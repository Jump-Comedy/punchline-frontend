"use client";
import { useSendTicketsFromLastOrderByEmailMutation } from "@store/apiSlice";
import { Form, Formik } from "formik";
import { useErrorHandler } from "@hooks/error-handler";
import { TextInput } from "@components/forms/text-input";
import Link from "next/link";
import { useSelector } from "react-redux";
import {
  BRAND_THEME_SETTING_KEYS,
  selectBrandThemeSetting,
} from "@store/site-slice";

export default function FindMyTickets() {
  const [sendTicketsFromLastOrderByEmail] =
    useSendTicketsFromLastOrderByEmailMutation();

  const submit = useErrorHandler(
    async (values) => {
      await sendTicketsFromLastOrderByEmail(values.email).unwrap();
    },
    {
      successMessage: `Tickets have been emailed!`,
      errorDisplay: "alert",
      successDisplay: "alert",
      showLoader: true,
    },
  );

  const show_manage_pass_message_on_find_my_tickets_page = useSelector(
    selectBrandThemeSetting(
      BRAND_THEME_SETTING_KEYS.show_manage_pass_message_on_find_my_tickets_page,
    ),
  );

  return (
    <div className={"text-black bg-white p-4"}>
      <p className={"mb-4"}>
        Enter your email address and we&apos;ll send you the latest set of
        tickets you&apos;ve ordered using that email.{" "}
        {show_manage_pass_message_on_find_my_tickets_page && (
          <>
            If you want a link to manage your pass emailed to you,{" "}
            <Link href={"/store/find-pass"} className={"link"}>
              click here
            </Link>
            .
          </>
        )}
      </p>
      <Formik initialValues={{ email: "" }} onSubmit={submit}>
        <Form>
          <div className={"flex flex-col gap-y-4 max-w-md"}>
            <div>
              <TextInput name="email" label={"Enter your email"} />
            </div>
            <div>
              <button className={"btn btn-primary"}>Submit</button>
            </div>
          </div>
        </Form>
      </Formik>
    </div>
  );
}
