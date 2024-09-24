"use client";
import { useUnsubscribeMutation } from "@store/adsSlice";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { ReadonlyURLSearchParams } from "next/dist/client/components/navigation";
import { Message } from "@components/message";
import Fallback from "@components/fallback";

export default function Page() {
  const [unsubscribe] = useUnsubscribeMutation();
  const searchParams = useSearchParams() as ReadonlyURLSearchParams;
  const [unsubscribed, setUnsubscribed] = useState(false);
  const [problem, setProblem] = useState("");
  useEffect(() => {
    const load = async () => {
      const subscriber_id = searchParams.get("subscriberId") as string;
      const mailing_list_id = searchParams.get("mailingListId") as string;
      const campaign_id = searchParams.get("campaignId") as string;
      try {
        await unsubscribe({
          subscriber_id,
          mailing_list_id,
          campaign_id,
        }).unwrap();
        setUnsubscribed(true);
      } catch (e: any) {
        setProblem("Problem unsubscribing.");
      }
    };
    load();
  }, [searchParams, unsubscribe]);

  return (
    <Suspense fallback={<Fallback />}>
      {unsubscribed && (
        <Message
          message={"You have been unsubscribed."}
          type={"success"}
          title={"Unsubscribed"}
        />
      )}
      {problem && (
        <Message message={`${problem}`} type={"error"} title={"Problem"} />
      )}
    </Suspense>
  );
}
