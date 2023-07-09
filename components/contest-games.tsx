"use client"
import {ContestGame} from "../models/models";
import {useState} from "react";
import SpinWheel from "./spin-wheel";
import {useCreateContestGameWinnerMutation} from "../store/apiSlice";

export default function ContestGames({contestGames, contestEntryId}: {contestEntryId: string, contestGames: ContestGame[]}) {
    const [winner, setWinner] = useState<boolean | undefined>(undefined)
    const [createContestGameWinner] = useCreateContestGameWinnerMutation()
    const isWinner = async (isWinner: boolean) => {
        try {
            if (isWinner) {
                await createContestGameWinner({contestEntryId, gameId: contestGames[0].game.id})
                console.log("is winner")
                setWinner(true)
            } else {
                console.log("is loser")
                setWinner(false)
            }
        } catch (e: any) {

        }
    }
    return <>
        {winner === undefined && <SpinWheel onGameComplete={isWinner} contestGame={contestGames[0]}/>}
        {winner === true && <div>CONGRATULATIONS! YOU HAVE WON</div>}
        {winner === false && <div>BETTER LUCK NEXT TIME</div>}
    </>
}