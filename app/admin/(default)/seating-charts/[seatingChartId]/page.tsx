"use client"
import SeatingChartForm from "../../../../../components/seating-chart-form";
import {PageName} from "../../../../../components/page-name";
import Link from "next/link";
import * as React from "react";

export default function Page({params}: any) {
    return <>

        <PageName title={"Edit Seating Chart"}/>
        <div className="text-sm breadcrumbs mb-2">
            <ul>
                <li><Link href={"/admin/seating-charts"}>Manage Seating Charts</Link></li>
                <li>Edit Seating Chart</li>
            </ul>
        </div>
        <SeatingChartForm seatingChartId={params.seatingChartId}/>
    </>
}
