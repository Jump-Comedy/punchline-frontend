"use client";
import { useGetContestQuery } from "@store/adsSlice";
import { useSearchParams } from "next/navigation";
import PlayContest from "@components/play-contest";

export default function Page() {
  const searchParams = useSearchParams();
  const contestId = Number(searchParams.get("contestId"));
  const { data: contest } = useGetContestQuery(contestId as number);
  if (!contest) return <div>Loading...</div>;
  return <PlayContest contest={contest} />;
}
