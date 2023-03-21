import * as React from "react";
import {Tip} from "../models/models";

type SingleTipProps = {
    tip: Tip
}
const getName = (t: Tip) => {
    return t.name ? t.name : 'Anonymous'
}
const getMessage = (t: Tip) => {
    return `${getName(t)} bought ${t.unitCount} ${t.unitCount === 1 ? 'drink' : 'drinks'} ${t.note ? ` and said ${t.note}` : ''}`
}
export function SingleTip({tip}: SingleTipProps) {
    return <div className="card w-full bg-accent text-primary-content mb-8">
        <div className="card-body">
            <h2 className="card-title">{getName(tip)}</h2>
            <p>{getMessage(tip)}</p>
        </div>
    </div>
}