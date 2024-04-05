"use client";
import { ContestEntry } from "../models/models";
import { useState } from "react";
import SpinWheel from "./spin-wheel";
import { useCompleteContestEntryMutation } from "../store/apiSlice";
import { toast, ToastContainer } from "react-toastify";

export default function ContestGames({
  contestEntry,
}: {
  contestEntry: ContestEntry;
}) {
  const [completeContestEntry] = useCompleteContestEntryMutation();
  const [showResults, setShowResults] = useState(false);
  const isWinner = async () => {
    try {
      await completeContestEntry({
        contestEntryId: contestEntry.id,
        gameId: contestEntry.contest.contestGames[0].game.id,
      });
      setShowResults(true);
    } catch (e: any) {
      toast.warning("There was a problem with your submission ", e);
    }
  };
  return (
    <>
      <ToastContainer />
      {!showResults && (
        <SpinWheel
          sectionCount={Math.floor(100 / contestEntry.contest.winProbability)}
          win={contestEntry.projectedWinner}
          onGameComplete={isWinner}
        />
      )}
      {showResults && (
        <div>
          {contestEntry.projectedWinner && (
            <div className={"text-3xl font-bold"}>
              Congratulations, you won!
            </div>
          )}
          {!contestEntry.projectedWinner && (
            <div className={"text-3xl font-bold"}>
              Sorry, better luck next time!
            </div>
          )}
          {contestEntry.subscribed && contestEntry.projectedWinner && (
            <div className={"text-lg mt-4"}>
              {contestEntry.contest.subscribedWonText}
            </div>
          )}
          {!contestEntry.subscribed && contestEntry.projectedWinner && (
            <div className={"text-lg mt-4"}>
              {contestEntry.contest.notSubscribedWonText}
            </div>
          )}
          {contestEntry.subscribed && !contestEntry.projectedWinner && (
            <div className={"text-lg mt-4"}>
              {contestEntry.contest.subscribedLostText}
            </div>
          )}
          {!contestEntry.subscribed && !contestEntry.projectedWinner && (
            <div className={"text-lg mt-4"}>
              {contestEntry.contest.notSubscribedLostText}
            </div>
          )}
        </div>
      )}
    </>
  );
}
