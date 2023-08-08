"use client"
import {PageName} from "../../../../../components/page-name";
import TableActionHeader from "../../../../../components/tables/table-action-header";
import TableWrapper from "../../../../../components/tables/table-wrapper";
import TableColumn from "../../../../../components/tables/table-column";
import {useGetCampaignsQuery} from "../../../../../store/apiSlice";
import {formatDate} from "../../../../../utils/date";
import {MarketingTabs} from "../../../../../components/mailing-list-tabs";
import EmptyListState from "../../../../../components/empty-list-state";
import TableLink from "../../../../../components/tables/table-link";
import {Message} from "../../../../../components/message";
import Link from "next/link";
import useMailingLists from "../../../../../hooks/mailing-lists";

export default function Page() {
    const {mailingLists} = useMailingLists()
    const {data: campaigns} = useGetCampaignsQuery()
    return <>
        <MarketingTabs activeId={"campaigns"}/>
        <PageName title={"Campaign Management"}/>

        {mailingLists && mailingLists.length !== 0 && <><TableActionHeader title={"Campaigns"} description={"List of campaigns"} linkHref={"/admin/marketing/campaigns/select-design"} linkText={"Create Campaign"}/>
        {campaigns && campaigns.items.length !== 0 && <TableWrapper>
            <thead className="bg-gray-50">
                <tr>
                    <TableColumn heading={true}>Name</TableColumn>
                    <TableColumn heading={true}>Status</TableColumn>
                    <TableColumn heading={true}>Created</TableColumn>
                    <TableColumn heading={true}>Views/Clicks/Bounces</TableColumn>
                </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
            {campaigns.items.map(c => <tr key={c.id}>
                        <TableColumn>
                            <TableLink href={ c.status === 'sent' ? `/admin/marketing/campaigns/${c.id}/finished` : `/admin/marketing/campaigns/email-builder?campaignId=${c.id}`}>{c.name}</TableLink>
                        </TableColumn>
                        <TableColumn>{c.status}</TableColumn>
                        <TableColumn>{formatDate(c.created_at)}</TableColumn>
                        <TableColumn>soon</TableColumn>
                </tr> )}
            </tbody>
        </TableWrapper>}
        <EmptyListState list={campaigns?.items} message={"No campaigns found."}/>
            </>}
        {mailingLists && mailingLists.length === 0 && <Message message={<div>You don&apos;t have any lists to create campaigns for. <Link className={"underline font-semibold"} href={"/admin/marketing/lists"}>Create a list to get started.</Link></div>} title={"No Lists Exist"} type={"warning"}/>}
    </>
}