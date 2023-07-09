import {ContestGame} from "../models/models";
import {useEffect, useState} from "react";
import {Wheel} from "react-custom-roulette";
import {WheelData} from "react-custom-roulette/dist/components/Wheel/types";
import Button from "./forms/button";

const WINNER_OPTION = '#1 WINNER'
const losingOptions = [
    {option: WINNER_OPTION, style: { backgroundColor: 'red', textColor: 'black' }},
    {option: '#2', style: { backgroundColor: 'gray', textColor: 'black' }},
    {option: '#3', style: { backgroundColor: 'blue', textColor: 'black' }},
    {option: '#4', style: { backgroundColor: 'yellow', textColor: 'black' }},
    {option: '#5', style: { backgroundColor: 'orange', textColor: 'black' }},
    {option: '#6', style: { backgroundColor: 'pink', textColor: 'black' }},
    {option: '#7', style: { backgroundColor: 'teal', textColor: 'black' }},
    {option: '#8', style: { backgroundColor: 'violet', textColor: 'black' }},
    {option: '#9', style: { backgroundColor: 'brown', textColor: 'black' }},
    {option: '#10', style: { backgroundColor: 'yellow', textColor: 'black' }},
    {option: '#11', style: { backgroundColor: 'blue', textColor: 'black' }},
    {option: '#12', style: { backgroundColor: 'lightblue', textColor: 'black' }},
    {option: '#13', style: { backgroundColor: 'white', textColor: 'black' }},
    {option: '#14', style: { backgroundColor: 'purple', textColor: 'black' }},
    {option: '#15', style: { backgroundColor: 'cyan', textColor: 'black' }},
    {option: '#16', style: { backgroundColor: 'magenta', textColor: 'black' }},
    {option: '#17', style: { backgroundColor: 'lavender', textColor: 'black' }},
    {option: '#18', style: { backgroundColor: 'cream', textColor: 'black' }},
    {option: '#19', style: { backgroundColor: 'white', textColor: 'black' }},
    {option: '#20', style: { backgroundColor: 'blue', textColor: 'black' }},
]

function randomIntFromInterval(min: number, max: number) {
    return Math.floor(Math.random() * (max - min + 1) + min)
}

function generateData(winProbability: number) {
    const lo = structuredClone(losingOptions)
    const numSlices = Math.floor(100 / winProbability)
    let data = []
    for (let i=0; i<numSlices-1; i++) {
        data.push({
            ...lo.shift(),
        })
    }
    return data
}

export default function SpinWheel({contestGame, onGameComplete}: {contestGame: ContestGame, onGameComplete: (won: boolean) => void}) {
    const [mustSpin, setMustSpin] = useState(false)
    const [data, setData] = useState<WheelData[]>([])
    const [prizeNumber, setPrizeNumber] = useState<number>()
    const [prizeDescription, setPrizeDescription] = useState<string>()

    useEffect(() => {
        const data = generateData(contestGame.winProbability)
        setData(data)
        const prizeNumber = randomIntFromInterval(0, data.length-1)
        setPrizeNumber(prizeNumber)
        setPrizeDescription(data[prizeNumber].option)
    }, [])

    if (prizeNumber === undefined) return <div>Loading...</div>
    return <div className={"flex flex-col gap-8 items-center"}>
        <Wheel
            mustStartSpinning={mustSpin}
            prizeNumber={prizeNumber}
            data={data}
            onStopSpinning={() => {
                onGameComplete(prizeDescription === WINNER_OPTION)
                setMustSpin(false);
            }}

        />
        <div>
            <Button onClick={() => setMustSpin(true)}><div className={"w-40"}>Spin</div></Button>
        </div>
    </div>
}