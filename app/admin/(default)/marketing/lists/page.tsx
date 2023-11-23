"use client"
import {
    useCreateMailingListMutation,
    useLazyDownloadSubscribersByMailingListIdQuery,
    useGetAccountsQuery
} from "../../../../../store/apiSlice";
import {PageName} from "../../../../../components/page-name";
import TableActionHeader from "../../../../../components/tables/table-action-header";
import TableWrapper from "../../../../../components/tables/table-wrapper";
import TableColumn from "../../../../../components/tables/table-column";
import {formatDate} from "../../../../../utils/date";
import {MarketingTabs} from "../../../../../components/mailing-list-tabs";
import EmptyListState from "../../../../../components/empty-list-state";
import {TextInput} from "../../../../../components/forms/text-input";
import * as React from "react";
import {useRef, useState} from "react";
import {Form, Formik} from "formik";
import {SelectInput} from "../../../../../components/forms/select-input";
import Button from "../../../../../components/forms/button";
import {toast, ToastContainer} from "react-toastify";
import {toastOptions} from "../../../../../utils/toast-options";
import Link from "next/link";
import TableLink from "../../../../../components/tables/table-link";
import useMailingLists from "../../../../../hooks/mailing-lists";
import {useToastErrorHandler} from "../../../../../hooks/toast-error-handler";

const listUrl = (slug: string) => {
    return `${window.location.protocol}//${window.location.hostname}/join/${slug}`
}
export default function Page() {
    const {mailingLists, refetch} = useMailingLists()
    const [createMailingList] = useCreateMailingListMutation()
    const [showNewListModal, setShowNewListModal] = useState(false)
    const {data: accounts} = useGetAccountsQuery()
    const [downloadSubscribersByMailingListId] = useLazyDownloadSubscribersByMailingListIdQuery()

    const download = async (url: string, fileName: string) => {
        const link = downloadLinkRef.current;
        link.setAttribute('download', fileName);
        link.setAttribute('href', url);
        link.click();
    }
    const downloadLinkRef = useRef<any>(null)

    const downloadCsv = useToastErrorHandler(async (mailingListId: string) => {
        const blobUrl = await downloadSubscribersByMailingListId(mailingListId).unwrap()
        await download(blobUrl, `subscribers-${mailingListId}.csv`)
    }, 'CSV downloaded');


    if (!mailingLists) return <div>Loading...</div>
    return <>
        <MarketingTabs activeId={"lists"}/>
        <PageName title={"Mailing Lists"}/>

        {mailingLists.length === 0 && <TableActionHeader title={"Mailing Lists"} description={"Mailing Lists you can send emails to."} onClick={() => setShowNewListModal(true)} linkText={"Create List"}/>}
        {mailingLists && mailingLists.length !== 0 && <TableWrapper>
            <thead className="bg-gray-50">
            <tr>
                <TableColumn heading={true}>URL</TableColumn>
                <TableColumn heading={true}>Subscribers</TableColumn>
                <TableColumn heading={true}>Unsubscribe Stats</TableColumn>
                <TableColumn heading={true}>Account</TableColumn>
                <TableColumn heading={true}>Created</TableColumn>
                <TableColumn heading={true}>Import</TableColumn>
                <TableColumn heading={true}>Download</TableColumn>
            </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
            {mailingLists.map(c => <tr key={c.id}>
                <TableColumn><Link target={"_blank"} href={listUrl(c.slug)}>{listUrl(c.slug)}</Link></TableColumn>
                <TableColumn><TableLink href={`/admin/marketing/lists/${c.id}/subscribers`}>{c.subscriberCount}</TableLink></TableColumn>
                <TableColumn><TableLink href={`/admin/marketing/lists/${c.id}/unsubscribes`}>Unsubscribe Stats</TableLink></TableColumn>
                <TableColumn>{c.account.name}</TableColumn>
                <TableColumn>{formatDate(c.created_at)}</TableColumn>
                <TableColumn><TableLink href={`/admin/marketing/lists/${c.id}/import`}>Import</TableLink></TableColumn>
                <TableColumn><TableLink href={'#'} onClick={() => {downloadCsv(c.id); return false}}>Download</TableLink></TableColumn>
            </tr> )}
            </tbody>
        </TableWrapper>}
        <EmptyListState list={mailingLists} message={"No mailing lists found."}/>


        <Formik initialValues={ {accountId: '', name: ''} } onSubmit={async (values) => {
            try {
                await createMailingList(values).unwrap()
                setShowNewListModal(false)
                toast.success("List created successfully", toastOptions)
                refetch()
            } catch (e: any) {
                toast.warning("Could not create list", toastOptions)
            }
        }
        }>{props => <Form>

            {showNewListModal && <div className={`modal ${showNewListModal ? 'modal-open' : ''}`}>
            <div className="modal-box">
                <h3 className="font-bold text-lg">Create List</h3>
                <div className="flex flex-col gap-y-4 mt-4">
                    <SelectInput  defaultDisplay={"Select an Account"} defaultDisplayValue={''} label="Account" name="accountId" options={accounts} optionValueField={"id"} optionDisplayField={"name"}/>
                    <TextInput label="Name" name="name" type="text"
                    />
                </div>
                <div className="modal-action">
                    <button type={"button"} onClick={e => setShowNewListModal(false)}>Cancel</button>
                    <Button type={"submit"} >Create List</Button>
                </div>
            </div>
        </div>}
            <a ref={downloadLinkRef}></a>
        </Form>}
        </Formik>

        <ToastContainer/>
    </>
}