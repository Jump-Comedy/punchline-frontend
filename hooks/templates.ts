import { useLazyGetTemplatesQuery } from "../store/adsSlice";
import { useSelector } from "react-redux";
import { selectAccount } from "../store/account-slice";
import { useEffect, useState } from "react";
import { Template } from "../models/models";
import toast from "react-hot-toast";

export default function useTemplates(type: string) {
  const [getTemplates] = useLazyGetTemplatesQuery();
  const account = useSelector(selectAccount);
  const [templates, setTemplates] = useState<Template[]>();
  const [render, setRender] = useState(0);
  useEffect(() => {
    if (!account) return;
    const load = async () => {
      try {
        setTemplates(
          await getTemplates({
            type_identifier: type,
            account_id: account.id,
          }).unwrap(),
        );
      } catch (e: any) {
        toast.error(e.data.error[0]);
      }
    };
    load();
  }, [account, render]);

  const fetch = () => {
    setRender((r) => r + 1);
  };

  return { templates, fetch };
}
