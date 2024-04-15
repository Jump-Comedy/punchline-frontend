"use client";
import { PageName } from "../../../../components/page-name";
import { useToastErrorHandler } from "../../../../hooks/toast-error-handler";
import { useResendVerificationEmailMutation } from "../../../../store/apiSlice";
import { ToastContainer } from "react-toastify";

export default function Page({ params }: any) {
  const [resendVerificationEmail] = useResendVerificationEmailMutation();
  const resendHandler = useToastErrorHandler(async () => {
    await resendVerificationEmail(decodeURIComponent(params.sub)).unwrap();
  }, "Email resent");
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
