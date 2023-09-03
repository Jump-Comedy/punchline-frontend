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
    const [loading, setLoading] = useState(false)
    useEffect(() => {
        if (!app || !seatingChartContainer) return;
        if (app && !seatingChartContainer) {
            app.stage.removeChildren()
            return
        }
        app.stage.addChild(seatingChartContainer)
        if (bound) {
            setLoading(true)
            setTimeout(() => {
                seatingChartContainer.boundItUp(app.stage)
                setLoading(false)
            }, 2000)
        }
    }, [app, seatingChartContainer])

    return <>
        <div className={"flex"}>
        <div className={"flex flex-col"}>
            <Stage width={1000} height={1000} options={ { backgroundColor: '#eee'} }  onMount={setApp}></Stage>
        </div>
    </div>
        <dialog className={`modal ${loading ? 'modal-open' : ''}`}>
            <div className="modal-box w-full text-center max-h-full h-max bg-gray-200">
                <span className="loading loading-bars loading-lg"></span>
            </div>
        </dialog>
    </>
};
