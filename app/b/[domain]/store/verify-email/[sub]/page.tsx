"use client";
import { PageName } from "@components/page-name";
import { useErrorHandler } from "@hooks/error-handler";
import { useResendVerificationEmailMutation } from "@store/apiSlice";
import { ToastContainer } from "react-toastify";

export default function Page({ params }: any) {
  const [resendVerificationEmail] = useResendVerificationEmailMutation();
  const resendHandler = useErrorHandler(
    async () => {
      await resendVerificationEmail(decodeURIComponent(params.sub)).unwrap();
    },
    { successMessage: "Email resent" },
  );
  return (
    <div>
      <PageName title={"Verify your email"} />
      <ToastContainer />
      <div className={"flex flex-col gap-y-2"}>
        <p>
          You must verify your email address. Please check your email to click
          on the verification link.
        </p>
        {params.sub && (
          <p>
            If you did not receive an email,{" "}
            <button className={"btn-link font-bold"} onClick={resendHandler}>
              click here to resend it.
            </button>
          </p>
        )}
        <p>If you need help, email us at info@mycomedytickets.com</p>
      </div>
    </div>
  );
}
