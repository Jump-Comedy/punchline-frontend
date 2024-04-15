"use client";
import { useUnsubscribeMutation } from "../../../store/apiSlice";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { ReadonlyURLSearchParams } from "next/dist/client/components/navigation";
import { Message } from "../../../components/message";
import Fallback from "../../../components/fallback";

export default function Page() {
  const [unsubscribe] = useUnsubscribeMutation();
  const searchParams = useSearchParams() as ReadonlyURLSearchParams;
  const [unsubscribed, setUnsubscribed] = useState(false);
  const [problem, setProblem] = useState("");
  useEffect(() => {
    const load = async () => {
      const subscriberId = searchParams.get("subscriberId") as string;
      const mailingListId = searchParams.get("mailingListId") as string;
      const campaignId = searchParams.get("campaignId") as string;
      try {
        await unsubscribe({ subscriberId, mailingListId, campaignId }).unwrap();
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
