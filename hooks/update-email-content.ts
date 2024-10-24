import { useSelector } from "react-redux";
import { selectAccount } from "@store/account-slice";
import { useUpdateEmailContentMutation } from "@store/adsSlice";
import { useErrorHandler } from "@hooks/error-handler";

export default function useUpdateEmailContent() {
  const account = useSelector(selectAccount);
  const [updateContent] = useUpdateEmailContentMutation();

  const handleUpdateContent = useErrorHandler(
    async ({
      email_id,
      content,
      body,
    }: {
      email_id: number;
      content: string;
      body: string;
    }) => {
      if (!account) return;
      await updateContent({
        email_id,
        content,
        body,
        account_id: account.id,
      }).unwrap();
    },
  );

  return { updateContent: handleUpdateContent };
}
