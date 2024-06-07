"use client";
import { Contest, ContestEntry } from "../models/models";
import { useState } from "react";
import SpinWheel from "./spin-wheel";
import { ToastContainer } from "react-toastify";
import { useErrorHandler } from "@hooks/error-handler";
import { useCompleteContestEntryMutation } from "@store/adsSlice";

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
          sectionCount={Math.floor(100 / (contest.win_probability * 100))}
          win={!!contestEntry.prize}
          onGameComplete={isWinner}
        />
      )}
      {showResults && (
        <div>
          {contestEntry.prize && (
            <div className={"text-3xl font-bold"}>
              Congratulations, you won!
            </div>
          )}
          {!contestEntry.prize && (
            <div className={"text-3xl font-bold"}>
              Sorry, better luck next time!
            </div>
          )}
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
