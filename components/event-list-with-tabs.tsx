"use client";
import React, {useState} from "react";
import {ProductsByRegion} from "../models/models";
import {EventList} from "./event-list";

type EventListProps = {
    productsByRegion: ProductsByRegion[]
    id?: string
    name?: string
}
export function EventListWithTabs({productsByRegion, id, name}: EventListProps) {
    const [showUpcoming, setShowUpcoming] = useState(true)

        return <div>
        <div className="tabs tabs-bordered mb-6">
            <a href={"#"} className={`tab tab-lg tab-bordered ${showUpcoming ? 'tab-active' : ''}`} onClick={e => {e.preventDefault(); setShowUpcoming(true)}}>Upcoming</a>
            <a href={"#"} className={`tab tab-lg tab-bordered ${showUpcoming ? '' : 'tab-active'}`} onClick={e => {e.preventDefault(); setShowUpcoming(false)}}>Past</a>
        </div>
            {showUpcoming && <EventList id={id} showPast={false} productsByRegion={productsByRegion}/>}
            {!showUpcoming && <EventList name={name} showPast={true} productsByRegion={productsByRegion}/>}
    </div>
}