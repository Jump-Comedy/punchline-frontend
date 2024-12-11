"use client";
import { selectAccount } from "@store/account-slice";
import { useSelector } from "react-redux";
import { useGetTipaltiIframeUrlMutation } from "@store/adsSlice";
import { useEffect, useState } from "react";

export default function Page() {
  const account = useSelector(selectAccount);
  const [get] = useGetTipaltiIframeUrlMutation();
  const [url, setUrl] = useState<string>();
  useEffect(() => {
    if (!account) return;
    get(account.id).then((r) => setUrl(r.data));
  }, [account]);

  if (!url) return <></>;
  return (
    <>
      <iframe src={url} style={{ height: "100%", width: "100%" }}></iframe>
    </>
  );
}
