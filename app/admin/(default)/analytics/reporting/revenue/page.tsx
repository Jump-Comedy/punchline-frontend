"use client"
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend
} from "recharts";
import {PageNameNew} from "../../../../../../components/page-name-new";
import React, {useState} from "react";
import ReportSelectionOptions from "../../../../../../components/date-range-picker";
import {useGetRevenueAnalyticsMutation} from "../../../../../../store/reportingSlice";
import {useSelector} from "react-redux";
import {selectAccount} from "../../../../../../store/account-slice";

export default function Page() {
    const account = useSelector(selectAccount)
    const [getRevenueAnalytics] = useGetRevenueAnalyticsMutation()
    const [data, setData] = useState([])

    if (!account) return <div>Loading...</div>
    return (
        <>
        <PageNameNew title={"Revenue"}/>
        <div className={"flex gap-x-6"}>
            <div>
                <BarChart
                    width={500}
                    height={300}
                    data={data}
                    margin={{
                        top: 5,
                        right: 30,
                        left: 20,
                        bottom: 5
                    }}
                >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="label" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="value" fill="#8884d8" />
                </BarChart>
            </div>
            <div>
                <ReportSelectionOptions onChange={async (values) => {
                    const data = await getRevenueAnalytics({...values, accountId: account.id}).unwrap()
                    setData(data)
                }}/>
            </div>
        </div>



        </>
    );


}