"use client"
import {Stage} from '@pixi/react';
import {Application} from '@pixi/app';
import {useEffect, useState} from "react";
import {SeatingChartContainer} from "../app/seating-map/seating-chart-container";

type SeatingChartFromProps = {
    seatingChartContainer?: SeatingChartContainer
    bound?: boolean
}

export default function SeatingChartForm({seatingChartContainer, bound}: SeatingChartFromProps) {
    const [app, setApp] = useState<Application>()
    useEffect(() => {
        if (!app || !seatingChartContainer) return;
        if (app && !seatingChartContainer) {
            app.stage.removeChildren()
            return
        }
        app.stage.addChild(seatingChartContainer)
        if (bound) {
            setTimeout(() => {
                seatingChartContainer.boundItUp(app.stage)
            }, 2000)
        }
    }, [app, seatingChartContainer])

    return <>
        <div className={"flex"}>
        <div className={"flex flex-col"}>
            <Stage width={1000} height={1000} options={ { backgroundColor: '#eee'} }  onMount={setApp}></Stage>
        </div>
    </div>
    </>
};
