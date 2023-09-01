"use client"
import {Stage} from '@pixi/react';
import {Application} from '@pixi/app';
import {useEffect, useState} from "react";
import {SeatingChartContainer} from "../app/seating-map/seating-chart-container";

type SeatingChartFromProps = {
    seatingChartContainer?: SeatingChartContainer
}

export default function SeatingChartForm({seatingChartContainer}: SeatingChartFromProps) {
    const [app, setApp] = useState<Application>()
    useEffect(() => {
        if (!app || !seatingChartContainer) return;
        if (app && !seatingChartContainer) {
            app.stage.removeChildren()
            return
        }
        app.stage.addChild(seatingChartContainer)
    }, [app, seatingChartContainer])

    return <>
        <div className={"flex"}>
        <div className={"flex flex-col"}>
            <Stage width={1200} height={1200} options={ { width: 1200, height: 1200, backgroundColor: '#eee'} }  onMount={setApp}></Stage>
        </div>
    </div>
    </>
};
