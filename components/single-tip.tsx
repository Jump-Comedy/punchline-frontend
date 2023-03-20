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
    return <div className="chat chat-start">
        <div className="chat-image avatar">
            <div className="w-10 rounded-full">
                <img src="https://cdn-icons-png.flaticon.com/512/2368/2368227.png"/>
            </div>
        </div>
        <div className="chat-header">
            {getName(tip)}
        </div>
        <div className="chat-bubble">{getMessage(tip)}</div>
    </div>
}