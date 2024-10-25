import { useSelector } from "react-redux";
import { selectAccount } from "@store/account-slice";
import { useUpdateEmailSettingMutation } from "@store/adsSlice";
import { useErrorHandler } from "@hooks/error-handler";

export default function useUpdateEmailSetting() {
  const account = useSelector(selectAccount);
  const [updateSetting] = useUpdateEmailSettingMutation();

  const handleUpdateEmailSetting = useErrorHandler(
    async ({
      email_id,
      name,
      value,
    }: {
      email_id: number;
      name: string;
      value: string;
    }) => {
      if (!account) return;
      await updateSetting({
        email_id,
        name,
        value,
        account_id: account.id,
      }).unwrap();
    },
    { successMessage: "Setting updated" },
  );

  return { updateEmailSetting: handleUpdateEmailSetting };
}
