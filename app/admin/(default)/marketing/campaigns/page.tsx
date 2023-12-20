"use client"
import {useLazyGetCampaignsQuery} from "../../../../../store/apiSlice";
import {formatDate, MONTH_DAY_TIME_FORMAT} from "../../../../../utils/date";
import {MarketingTabs} from "../../../../../components/mailing-list-tabs";
import EmptyListState from "../../../../../components/empty-list-state";
import Link from "next/link";
import * as React from "react";
import {useCallback, useEffect, useState} from "react";
import {Campaign, CampaignStatus} from "../../../../../models/models";
import ReactPaginate from "react-paginate";
import {defaultPaginationInput, PaginationInput, usePagination} from "../../../../../hooks/pagination";
import {useSelector} from "react-redux";
import {selectAccount} from "../../../../../store/account-slice";
import {PageNameNew} from "../../../../../components/page-name-new";
import Image from "next/image";

const draftImage = 'https://plus.unsplash.com/premium_photo-1682310468892-5d8ade38f606?q=80&w=500&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
function coerceNullToZero(value: number) {
    if (!value) return 0
    else return value
}
export default function Page() {
    const account = useSelector(selectAccount)
    const [getCampaigns] = useLazyGetCampaignsQuery()
    const [status, setStatus] = useState<CampaignStatus>()
    const [campaigns, setCampaigns] = useState<Campaign[]>()


    const loadItems = useCallback(async (input: PaginationInput) => {
        if (!account) return
        const campaigns = await getCampaigns({...input, accountId: account.id, status: status ? status.toString() : undefined}).unwrap()
        setCampaigns(campaigns.items)
        initialize(campaigns.count)

    }, [getCampaigns, account, status])

    useEffect(() => {
        if (!account) return
        loadItems(defaultPaginationInput)
    }, [account, status])

    const {pageCount, initialize, handlePageChange} = usePagination({loadItems})


    if (!campaigns || !account) return <div>Loading...</div>
    return <>
        <MarketingTabs activeId={"campaigns"}/>
        <PageNameNew title={"Campaigns"}>
            <Link className={"btn btn-primary"} href={"/admin/marketing/campaigns/select-design"}>Create Campaign</Link>
        </PageNameNew>
        <div className="join flex place-content-end">
            <button onClick={() => setStatus(undefined)} className={`btn btn-sm join-item ${!status && 'btn-accent'}`}>All</button>
            <button onClick={() => setStatus(CampaignStatus.SENT)} className={`btn btn-sm join-item ${status === CampaignStatus.SENT ? 'btn-accent' : ''}`}>Sent</button>
            <button onClick={() => setStatus(CampaignStatus.SCHEDULED)}  className={`btn btn-sm join-item ${status === CampaignStatus.SCHEDULED ? 'btn-accent' : ''}`}>Scheduled</button>
            <button onClick={() => setStatus(CampaignStatus.DRAFT)}  className={`btn btn-sm join-item ${status === CampaignStatus.DRAFT ? 'btn-accent' : ''}`}>Draft</button>
        </div>

        { (campaigns && campaigns.length !== 0) ? <div className={"mt-4 flex gap-4 flex-wrap justify-start"}>
            {campaigns.map(c => <div key={c.id} className="w-full sm:w-auto card card-side bg-base-200 shadow-xl">
                    <figure>
                        <Image src={c.thumbnail ? c.thumbnail : draftImage} alt={c.name} width={200} height={200}/>
                    </figure>
                    <div className="card-body">
                        <h2 className="card-title">
                            {c.name}
                        </h2>
                        <div>
                            {c.status === CampaignStatus.SCHEDULED.toString() &&
                                <div className={"flex flex-col"}>
                                    <div className={"text-blue-500 font-bold"}>Scheduled</div>
                                    <div className={"text-gray-500 text-xs"}> for {formatDate(c.scheduledAt as Date, MONTH_DAY_TIME_FORMAT)}</div>
                                </div>}
                            {c.status === CampaignStatus.SENT.toString() &&
                                <div className={"flex flex-col"}>
                                    <div className={"text-green-600 font-bold"}>Sent to {c.sentToCount} </div>
                                    <div className={"text-gray-500 text-xs"}>at {formatDate(c.sentAt, MONTH_DAY_TIME_FORMAT)}</div>
                                </div>}
                            {c.status === CampaignStatus.DRAFT.toString() &&
                                <div className={"flex flex-col"}>
                                    <div className={"text-yellow-600 font-bold"}>Draft</div>
                                    <div className={"text-gray-500 text-xs"}>Updated at {formatDate(c.updated_at, MONTH_DAY_TIME_FORMAT)}</div>
                                </div>}
                        </div>

                        <div>
                            {(c.status === CampaignStatus.DRAFT.toString() || c.status === CampaignStatus.SCHEDULED.toString()) &&
                                <div className={"text-xs"}>Stats available after sending</div>
                            }

                            {c.status === CampaignStatus.SENT.toString() && <div className={"flex flex-col sm:flex-row"}>
                                <div className={"text-xs"}>O/C/B:</div>
                                { (coerceNullToZero(c.opens) === 0) ?
                                    <div className={"text-xs"}>Available soon</div> :
                                    <div className={"text-xs"}>{coerceNullToZero(c.opens)} / {coerceNullToZero(c.clicks)} / {coerceNullToZero(c.bounced)}</div>
                                }
                            </div>}

                            {c.status === CampaignStatus.SENT.toString() && <div className={"flex flex-col sm:flex-row"}><div className={"text-xs"}>Unsubscribes:</div><div className={"text-xs"}>{c.unsubscribeCount}</div></div>}

                        </div>

                        <div className="card-actions items-end">
                            <Link className={"btn btn-primary btn-sm"}  href={ c.status === 'sent' ? `/admin/marketing/campaigns/${c.id}/finished` : `/admin/marketing/campaigns/email-builder?campaignId=${c.id}`}>Manage</Link>
                        </div>
                    </div>
                </div>
            )}
            <ReactPaginate
            onPageChange={handlePageChange}
        pageRangeDisplayed={5}
        pageCount={pageCount}
        /></div> : <EmptyListState list={campaigns} message={"No campaigns found."}/>}
    </>
}
