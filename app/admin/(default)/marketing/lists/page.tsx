"use client"
import {
    useCreateMailingListMutation,
    useGetAccountsQuery,
    useGetMailingListsQuery, useImportSubscribersIntoListMutation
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
import {useState} from "react";
import {Form, Formik} from "formik";
import {SelectInput} from "../../../../../components/forms/select-input";
import Button from "../../../../../components/forms/button";
import {toast, ToastContainer} from "react-toastify";
import {toastOptions} from "../../../../../utils/toast-options";
import Link from "next/link";
import {FileInput} from "../../../../../components/forms/file-input";
import TableLink from "../../../../../components/tables/table-link";
import {ROLE_ADMIN, useAdminUser} from "../../../../../hooks/admin-user";

const listUrl = (slug: string) => {
    return `${window.location.protocol}//${window.location.hostname}/join/${slug}`
}
export default function Page() {
    const {data: mailingLists, refetch: refetchMailingLists} = useGetMailingListsQuery()
    const [createMailingList] = useCreateMailingListMutation()
    const [showNewListModal, setShowNewListModal] = useState(false)
    const [listImportingInto, setListImportingInto] = useState("")
    const {data: accounts} = useGetAccountsQuery()
    const [importSubscribersIntoList, importStatus] = useImportSubscribersIntoListMutation()
    const {hasRole} = useAdminUser()

    return <>
        <MarketingTabs activeId={"lists"}/>
        <PageName title={"Mailing Lists"}/>

        <TableActionHeader title={"Mailing Lists"} description={"Mailing Lists you can send emails to."} onClick={() => setShowNewListModal(true)} linkText={"Create List"}/>
        {mailingLists && mailingLists.length !== 0 && <TableWrapper>
            <thead className="bg-gray-50">
            <tr>
                <TableColumn heading={true}>List Name</TableColumn>
                <TableColumn heading={true}>Subscribers</TableColumn>
                <TableColumn heading={true}>Account</TableColumn>
                <TableColumn heading={true}>Created</TableColumn>
                {hasRole(ROLE_ADMIN) && <TableColumn heading={true}>Import</TableColumn>}
            </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
            {mailingLists.map(c => <tr key={c.id}>
                <TableColumn>{c.providerList.name}<br/><Link target={"_blank"} className={"text-gray-500 text-xs"} href={listUrl(c.slug)}>{listUrl(c.slug)}</Link></TableColumn>
                <TableColumn><TableLink href={`/admin/marketing/lists/${c.id}/subscribers`}>{c.providerList.subscriber_count}</TableLink></TableColumn>
                <TableColumn>{c.account.name}</TableColumn>
                <TableColumn>{formatDate(c.created_at)}</TableColumn>
                {hasRole(ROLE_ADMIN) && <TableColumn><TableLink href="#" onClick={ (e: any) => { e.preventDefault(); setListImportingInto(c.id) } }>Import</TableLink></TableColumn>}
            </tr> )}
            </tbody>
        </TableWrapper>}
        <EmptyListState list={mailingLists} message={"No mailing lists found."}/>


        <Formik initialValues={ {accountId: '', name: ''} } onSubmit={async (values) => {
            try {
                await createMailingList(values).unwrap()
                setShowNewListModal(false)
                toast.success("List created successfully", toastOptions)
                refetchMailingLists()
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

        </Form>}
        </Formik>

        <Formik initialValues={ { id: "", file: null} } onSubmit={async (values) => {
            try {
                const formData = new FormData()
                formData.append("id", listImportingInto)
                formData.append("file", values.file as unknown as Blob)
                await importSubscribersIntoList(formData)
            } catch (e: any) {
                toast.warning("Could not import subscribers", toastOptions)
            }
        }
        }>{props => <Form encType="multipart/form-data">
        <div className={`modal ${listImportingInto ? 'modal-open' : ''}`}>
            <div className="modal-box">
                <h3 className="font-bold text-lg">Import Subscribers</h3>
                <div className="flex flex-col gap-y-4 mt-4">
                    <FileInput label="Name" name="file"  />
                </div>
                <div className="modal-action">
                    <button type={"button"} onClick={e => setListImportingInto("")}>Cancel</button>
                    <Button type={"submit"} >Import Subscribers</Button>
                </div>
            </div>
        </div>
        </Form>}</Formik>


        <ToastContainer/>
    </>
}