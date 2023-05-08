import React, {useState} from "react";
import {Product} from "../models/models";
import {EventList} from "./event-list";

type EventListProps = {
    products?: Product[]
    id?: string
    name?: string
}
export function EventListWithTabs({products, id, name}: EventListProps) {
    const [showUpcoming, setShowUpcoming] = useState(true)

        return <div>
        <div className="tabs mb-6">
            <a className={`tab tab-lg tab-bordered ${showUpcoming ? 'tab-active' : ''}`} onClick={e => setShowUpcoming(true)}>Upcoming</a>
            <a className={`tab tab-lg tab-bordered ${showUpcoming ? '' : 'tab-active'}`} onClick={e => setShowUpcoming(false)}>Past</a>
        </div>
            {showUpcoming && <EventList id={id} showPast={false} products={products}/>}
            {!showUpcoming && <EventList name={name} showPast={true} products={products}/>}
    </div>
}