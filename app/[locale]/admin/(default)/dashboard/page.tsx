"use client";
import useLiveViewUrl from "@hooks/create-liveview-url";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useDocumentTitle } from "usehooks-ts";

export default function Page() {
  useDocumentTitle("Loading...");
  const { createLiveViewUrl, is_ready } = useLiveViewUrl();
  const router = useRouter();
  useEffect(() => {
    if (createLiveViewUrl) {
      if (is_ready) {
        router.push(createLiveViewUrl("/live/dashboard"));
      }
    }
  }, [createLiveViewUrl, is_ready]);

  return <div>Loading...</div>;
}
