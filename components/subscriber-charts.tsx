"use client"
import React, {useState} from "react";
import {useSelector} from "react-redux";
import ReportSelectionOptions from "./date-range-picker";
import {selectAccount} from "../store/account-slice";
import {useGetSubscriberCountMutation} from "../store/reportingSlice";
import BarChart from "./charts/bar-chart";

export default function SubscriberCharts() {
    const account = useSelector(selectAccount)
    const [getSubscriberCount] = useGetSubscriberCountMutation()
    const [subscriberData, setSubscriberData] = useState([])

    if (!account) return <div>Loading...</div>
    return (
        <>
            <div className={"flex gap-6 flex-wrap-reverse place-content-center"}>
                <div className={"w-full flex flex-col"}>
                    <BarChart title={"Subscriber Data"} data={subscriberData}/>
                </div>
                <div>
                    <ReportSelectionOptions onChange={async (values) => {
                        setSubscriberData(await getSubscriberCount({...values, accountId: account.id}).unwrap())
                    }}/>
                </div>
            </div>
        </>
    );
}