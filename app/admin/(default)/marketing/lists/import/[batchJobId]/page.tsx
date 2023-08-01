"use client"
import {useEffect, useState} from "react";
import {useMedusa} from "../../../../../../../hooks/medusa";
import {BatchJob} from "@medusajs/medusa";
import {PageName} from "../../../../../../../components/page-name";
import {MarketingTabs} from "../../../../../../../components/mailing-list-tabs";
import {Message} from "../../../../../../../components/message";
import Link from "next/link";
import {FaCircleNotch} from "react-icons/fa";
import * as React from "react";

function formatAsPercentage(n: number): string {
    return Number(n).toLocaleString(undefined,{style: 'percent', minimumFractionDigits:0});
}
function isError(batchJob: BatchJob): boolean {
    return batchJob.status === "failed" && batchJob.result && (batchJob.result as any).errors && (batchJob.result as any).errors.length
}

function getErrorMessage(batchJob: BatchJob): string {
    if (isError(batchJob)) {
        return (batchJob.result as any).errors[0]
    } else {
        return ""
    }
}

function isCompleted(batchJob: BatchJob): boolean {
    return batchJob.status === "completed"
}

function getPercentageComplete(batchJob: BatchJob): string | React.ReactNode {
    if (batchJob.result) {
        return formatAsPercentage(batchJob.result.progress as number)
    } else {
        return <FaCircleNotch className={"fa-spin h-8 w-8"}/>
    }
}

export default function Page({params}: any) {

    const [batchJob, setBatchJob] = useState<BatchJob>()
    const {medusa} = useMedusa()
    const [refresh, setRefresh] = useState(0)

    useEffect(() => {
        setTimeout(() => setRefresh(r => r + 1), 5000)
    }, [refresh])

    useEffect(() => {
        const load = async () => {
            setBatchJob((await medusa.admin.batchJobs.retrieve(params.batchJobId)).batch_job)
        }
        load()
    }, [refresh])

    if (!batchJob) return <div>Loading...</div>
    return <div>
        <MarketingTabs activeId={"lists"}/>
        <PageName title={`Import Status for ${batchJob.context.listName}`}/>
        <p className={"mb-4"}>This page refreshes automatically and shows the latest status of the import you started.
            If this is a big upload, you can bookmark this
            page and check back later on its status.</p>
        {isError(batchJob) &&
            <Message title={"Error Processing Import"} message={getErrorMessage(batchJob)} type={"warning"}/>}
        {!isError(batchJob) &&
            <div className="stats shadow">
                <div className="stat place-items-center">
                    <div className="stat-title">Total Records</div>
                    <div className="stat-value">{batchJob.result ? batchJob.result.count : <FaCircleNotch className={"fa-spin h-8 w-8"}/>}</div>
                </div>
                <div className="stat place-items-center">
                    <div className="stat-title">Records Processed</div>
                    <div className="stat-value">{batchJob.result ? batchJob.result.advancement_count : <FaCircleNotch className={"fa-spin h-8 w-8"}/>}</div>
                </div>
                <div className="stat place-items-center">
                    <div className="stat-title">Percentage Complete</div>
                    <div className="stat-value">{getPercentageComplete(batchJob)}</div>
                </div>
            </div>
        }
        {isCompleted(batchJob) && <div className={"flex gap-x-2 mt-4"}>
            <div className="join">
                <Link className={"join-item btn input-bordered btn-primary"} href={`/admin/marketing/lists/${batchJob.context.listId}/subscribers`}>View List Subscribers</Link>
                <Link className={"join-item btn input-bordered btn-primary"} href={`/admin/marketing/lists/${batchJob.context.listId}/import`}>Import Another File</Link>
                <Link className={"join-item btn input-bordered btn-primary"} href={`/admin/marketing/lists`}>View Lists</Link>
                <Link className={"join-item btn input-bordered btn-primary"} href={`/admin/marketing/campaigns`}>View Campaigns</Link>
            </div>
        </div>}
    </div>
}