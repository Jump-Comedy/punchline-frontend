"use client";
import { useSearchParams } from "next/navigation";
import PlayContest from "@components/play-contest";

export default function Page() {
  const searchParams = useSearchParams();
  const contestKey = searchParams.get("key") as string;
  return (
    <div className={"m-auto max-w-xl"}>
      <PlayContest contestKey={contestKey} />
    </div>
  );
}
