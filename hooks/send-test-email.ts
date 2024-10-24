import { useSendTestEmailMutation } from "@store/adsSlice";
import { useErrorHandler } from "@hooks/error-handler";
import { useAccount } from "@hooks/account";

export default function useSendTestEmail() {
  const [sendTestEmail] = useSendTestEmailMutation();
  const { account } = useAccount();

  const doSendTestEmail = useErrorHandler(
    async ({ email, email_id }: { email: string; email_id: number }) => {
      if (!account) return;
      await sendTestEmail({
        email,
        email_id,
        account_id: account.id,
      }).unwrap();
    },
    { successMessage: "Test email successfully sent" },
  );

  return { sendTestEmail: doSendTestEmail };
}
