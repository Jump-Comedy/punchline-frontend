import { useGetTipaltiIframeUrlMutation } from "@store/adsSlice";
import React, { useEffect, useState } from "react";

export default function useTipaltiIframeUrl(props: {
  payment_destination_id: string;
  page: string;
}) {
  const [get] = useGetTipaltiIframeUrlMutation();
  const [url, setUrl] = useState<string>();

  useEffect(() => {
    get(props).then((r) => setUrl(r.data));
  }, []);

  return { url };
}
