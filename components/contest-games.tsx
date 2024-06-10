"use client";
import { Contest, ContestEntry } from "../models/models";
import { useState } from "react";
import SpinWheel from "./spin-wheel";
import { ToastContainer } from "react-toastify";
import { useErrorHandler } from "@hooks/error-handler";
import { useCompleteContestEntryMutation } from "@store/adsSlice";

function getSectionCount(probability: number) {
  if (probability <= 0 || probability > 1) {
    throw new Error(
      "Probability must be between 0 and 1 (exclusive of 0 and inclusive of 1).",
    );
  }
  return Math.round(1 / probability);
}
export default function ContestGames({
  contestEntry,
  contest,
}: {
  contestEntry: ContestEntry;
  contest: Contest;
}) {
  const [completeContestEntry] = useCompleteContestEntryMutation();
  const [showResults, setShowResults] = useState(false);
  const isWinner = useErrorHandler(async () => {
    await completeContestEntry(contestEntry.id).unwrap();
    setShowResults(true);
  });
  return (
    <>
      <ToastContainer />
      {!showResults && (
        <SpinWheel
          sectionCount={getSectionCount(contest.win_probability)}
          win={!!contestEntry.prize}
          onGameComplete={isWinner}
        />
      )}
      {showResults && (
        <div>
          {contestEntry.prize && (
            <div className={"text-lg mt-4"}>
              {contestEntry.prize.winner_message}
            </div>
          )}
          {contestEntry.subscribed && !contestEntry.prize && (
            <div className={"text-lg mt-4"}>{contest.subscribed_lost_text}</div>
          )}
          {!contestEntry.subscribed && !contestEntry.prize && (
            <div className={"text-lg mt-4"}>
              {contest.not_subscribed_lost_text}
            </div>
          )}
        </div>
      )}
    </>
  );
}
