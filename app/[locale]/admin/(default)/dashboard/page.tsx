"use client";
import useLiveViewUrl from "@hooks/create-liveview-url";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useDocumentTitle } from "usehooks-ts";

export default function Page() {
  useDocumentTitle("Loading...");
  const { createLiveViewUrl } = useLiveViewUrl();
  const router = useRouter();
  useEffect(() => {
    if (createLiveViewUrl) {
      router.push(createLiveViewUrl("/live/dashboard"));
    }
  }, [createLiveViewUrl]);

  return <div>Loading...</div>;
}
