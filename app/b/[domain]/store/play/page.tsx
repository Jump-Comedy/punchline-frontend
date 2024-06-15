"use client";
import { useSearchParams } from "next/navigation";
import PlayContest from "@components/play-contest";

export default function Page() {
  const searchParams = useSearchParams();
  const contestId = Number(searchParams.get("contestId"));
  return <PlayContest contestId={contestId} />;
}
