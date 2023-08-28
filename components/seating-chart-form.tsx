"use client"
import {Stage} from '@pixi/react';
import {Application} from '@pixi/app';
import {useEffect, useState} from "react";
import {ToastContainer} from "react-toastify";
import {SeatingChartContainer} from "../app/seating-map/seating-chart-container";

type SeatingChartFromProps = {
    seatingChartContainer: SeatingChartContainer
}

export default function SeatingChartForm({seatingChartContainer}: SeatingChartFromProps) {
    const [app, setApp] = useState<Application>()
    useEffect(() => {
        if (!app) return;
        app.stage.addChild(seatingChartContainer)
    }, [app])
    return <>
        <ToastContainer/>
        <div className={"flex"}>
        <div className={"flex flex-col"}>
            <Stage options={ {backgroundColor: '#eee'} }  onMount={setApp}></Stage>
        </div>
    </div>
    </>
};
