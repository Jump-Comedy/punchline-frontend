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
  selectBrandThemeText,
} from "@store/site-slice";

export default function FindMyTickets() {
  const [sendTicketsFromLastOrderByEmail] =
    useSendTicketsFromLastOrderByEmailMutation();

  const find_my_tickets_not_found_message = useSelector(
    selectBrandThemeText(
      BRAND_THEME_SETTING_KEYS.find_my_tickets_not_found_message,
    ),
  );
  const button_background_color = useSelector(
    selectBrandThemeSetting(
      BRAND_THEME_SETTING_KEYS.primary_button_background_color,
    ),
  );
  const button_text_color = useSelector(
    selectBrandThemeSetting(BRAND_THEME_SETTING_KEYS.primary_button_text_color),
  );
  const submit = useErrorHandler(
    async (values) => {
      try {
        await sendTicketsFromLastOrderByEmail(values.email).unwrap();
      } catch (e) {
        throw new Error(find_my_tickets_not_found_message);
      }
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
    <div>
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
              <button
                className={"btn btn-primary"}
                style={{
                  color: button_text_color,
                  backgroundColor: button_background_color,
                  border: "none",
                }}
              >
                Submit
              </button>
            </div>
          </div>
        </Form>
      </Formik>
    </div>
  );
}
