"use client"
import {ContestEntry} from "../models/models";
import {useState} from "react";
import SpinWheel from "./spin-wheel";
import {useCreateContestGameWinnerMutation} from "../store/apiSlice";

export default function ContestGames({contestEntry}: {contestEntry: ContestEntry}) {
    const [createContestGameWinner] = useCreateContestGameWinnerMutation()
    const [showResults, setShowResults] = useState(false)
    const isWinner = async () => {
        try {
            if (contestEntry.projectedWinner) {
                await createContestGameWinner({contestEntryId: contestEntry.id, gameId: contestEntry.contest.contestGames[0].game.id})
            }
            setShowResults(true)
        } catch (e: any) {

        }
    }
    return <>
        {!showResults && <SpinWheel sectionCount={Math.floor(100 / contestEntry.contest.winProbability)}
                                            win={contestEntry.projectedWinner}
                                            onGameComplete={isWinner}/>}
        {showResults && <div>
            {contestEntry.projectedWinner && <div className={"text-3xl font-bold"}>
                Congratulations, you won!
            </div>}
            {!contestEntry.projectedWinner && <div className={"text-3xl font-bold"}>
                Sorry, better luck next time!
            </div>}
            {contestEntry.subscribed && contestEntry.projectedWinner === true && <div className={"text-lg mt-4"}>
                {contestEntry.contest.subscribedWonText}
            </div>}
            {!contestEntry.subscribed && contestEntry.projectedWinner === true && <div className={"text-lg mt-4"}>
                {contestEntry.contest.notSubscribedWonText}
            </div>}
            {contestEntry.subscribed && contestEntry.projectedWinner === false && <div className={"text-lg mt-4"}>
                {contestEntry.contest.subscribedLostText}
            </div>}
            {!contestEntry.subscribed && contestEntry.projectedWinner === false && <div className={"text-lg mt-4"}>
                {contestEntry.contest.notSubscribedLostText}
            </div>}
        </div>}

    </>
}