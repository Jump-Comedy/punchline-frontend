"use client"
import TableWrapper from "../../../../../components/tables/table-wrapper";
import TableColumn from "../../../../../components/tables/table-column";
import {useLazyGetCampaignsQuery} from "../../../../../store/apiSlice";
import {formatDate, formatDateStored} from "../../../../../utils/date";
import {MarketingTabs} from "../../../../../components/mailing-list-tabs";
import EmptyListState from "../../../../../components/empty-list-state";
import TableLink from "../../../../../components/tables/table-link";
import {Message} from "../../../../../components/message";
import Link from "next/link";
import useMailingLists from "../../../../../hooks/mailing-lists";
import * as React from "react";
import {useCallback, useEffect, useState} from "react";
import {Campaign, CampaignStatus} from "../../../../../models/models";
import ReactPaginate from "react-paginate";
import {defaultPaginationInput, PaginationInput, usePagination} from "../../../../../hooks/pagination";
import {useSelector} from "react-redux";
import {selectAccount} from "../../../../../store/account-slice";
import {PageNameNew} from "../../../../../components/page-name-new";

function coerceNullToZero(value: number) {
    if (!value) return 0
    else return value
}
export default function Page() {
    const account = useSelector(selectAccount)
    const {mailingLists} = useMailingLists()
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
            { (mailingLists && mailingLists.length !== 0) && <Link className={"btn btn-primary"} href={"/admin/marketing/campaigns/select-design"}>Create Campaign</Link>}
        </PageNameNew>
        <div className="join flex place-content-end">
            <button onClick={() => setStatus(undefined)} className={`btn btn-sm join-item ${!status && 'btn-accent'}`}>All</button>
            <button onClick={() => setStatus(CampaignStatus.SENT)} className={`btn btn-sm join-item ${status === CampaignStatus.SENT ? 'btn-accent' : ''}`}>Sent</button>
            <button onClick={() => setStatus(CampaignStatus.SCHEDULED)}  className={`btn btn-sm join-item ${status === CampaignStatus.SCHEDULED ? 'btn-accent' : ''}`}>Scheduled</button>
            <button onClick={() => setStatus(CampaignStatus.DRAFT)}  className={`btn btn-sm join-item ${status === CampaignStatus.DRAFT ? 'btn-accent' : ''}`}>Draft</button>
        </div>

        { (campaigns && campaigns.length !== 0) ? <>
            <TableWrapper>
            <thead className="bg-gray-50">
                <tr>
                    <TableColumn heading={true}>Name</TableColumn>
                    <TableColumn heading={true}>Status</TableColumn>
                    <TableColumn heading={true}>Created</TableColumn>
                    <TableColumn heading={true}>Updated</TableColumn>
                    <TableColumn heading={true}>Unsubscribes</TableColumn>
                    <TableColumn heading={true}>Opens/Clicks/Bounces</TableColumn>
                </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
            {campaigns.map(c => <tr key={c.id}>
                        <TableColumn>
                            <TableLink href={ c.status === 'sent' ? `/admin/marketing/campaigns/${c.id}/finished` : `/admin/marketing/campaigns/email-builder?campaignId=${c.id}`}>{c.name}</TableLink>
                        </TableColumn>
                        <TableColumn>
                            {c.status === CampaignStatus.SCHEDULED.toString() && <span>Scheduled for {formatDate(c.scheduledAt as Date)}</span>}
                            {c.status === CampaignStatus.SENT.toString() && <span>Sent to {c.sentToCount} at {formatDate(c.sentAt)}</span>}
                            {c.status === CampaignStatus.DRAFT.toString() && <span>Draft</span>}

                        </TableColumn>
                        <TableColumn>{formatDate(c.created_at)}</TableColumn>
                        <TableColumn>{formatDate(c.updated_at)}</TableColumn>
                        <TableColumn>{c.unsubscribeCount}</TableColumn>
                        <TableColumn>
                            {coerceNullToZero(c.opens)} / {coerceNullToZero(c.clicks)} / {coerceNullToZero(c.bounced)}
                        </TableColumn>
                </tr> )}
            </tbody>
        </TableWrapper>
            <ReactPaginate
            onPageChange={handlePageChange}
        pageRangeDisplayed={5}
        pageCount={pageCount}
        /></> : <EmptyListState list={campaigns} message={"No campaigns found."}/>}

        {mailingLists && mailingLists.length === 0 && <Message message={<div>You don&apos;t have any lists to create campaigns for. <Link className={"underline font-semibold"} href={"/admin/marketing/lists"}>Create a list to get started.</Link></div>} title={"No Lists Exist"} type={"warning"}/>}
    </>
}