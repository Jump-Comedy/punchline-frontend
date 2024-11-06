import { useSelector } from "react-redux";
import { selectAccount } from "@store/account-slice";
import { useUpdateMailingListSettingMutation } from "@store/adsSlice";
import { useErrorHandler } from "@hooks/error-handler";

export default function useUpdateMailingListSetting() {
  const account = useSelector(selectAccount);
  const [updateSetting] = useUpdateMailingListSettingMutation();

  const handleUpdateSetting = useErrorHandler(
    async ({
      mailing_list_id,
      name,
      value,
    }: {
      mailing_list_id: string;
      name: string;
      value: any;
    }) => {
      if (!account) return;
      await updateSetting({
        mailing_list_id,
        name,
        value,
        account_id: account.id,
      }).unwrap();
    },
    { successMessage: "Setting updated" },
  );

  return { updateSetting: handleUpdateSetting };
}
