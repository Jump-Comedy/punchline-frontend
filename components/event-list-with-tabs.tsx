import React, {useState} from "react";
import {Product} from "../models/models";
import {EventList} from "./event-list";

type EventListProps = {
    products: Product[]
}
export function EventListWithTabs({products}: EventListProps) {
    const [showUpcoming, setShowUpcoming] = useState(true)

        return <div>
        <div className="tabs mb-6">
            <a className={`tab tab-lg tab-bordered ${showUpcoming ? 'tab-active' : ''}`} onClick={e => setShowUpcoming(true)}>Upcoming</a>
            <a className={`tab tab-lg tab-bordered ${showUpcoming ? '' : 'tab-active'}`} onClick={e => setShowUpcoming(false)}>Past</a>
        </div>
            {showUpcoming && <EventList showPast={false} products={products}/>}
            {!showUpcoming && <EventList showPast={true} products={products}/>}
    </div>
}