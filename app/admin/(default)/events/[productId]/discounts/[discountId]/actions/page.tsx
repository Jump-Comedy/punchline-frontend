"use client"
import {PageName} from "../../../../../../../../components/page-name";
import TableActionHeader from "../../../../../../../../components/tables/table-action-header";
import TableWrapper from "../../../../../../../../components/tables/table-wrapper";
import TableColumn from "../../../../../../../../components/tables/table-column";
import useDiscountEmailActions from "../../../../../../../../hooks/discount-email-actions";
import * as React from "react";
import {useState} from "react";
import {DiscountEmailAction, FormModes} from "../../../../../../../../models/models";
import DiscountEmailActionFormFields, {
    DiscountEmailActionValues
} from "../../../../../../../../components/discount-email-action-form-fields";
import EmptyListState from "../../../../../../../../components/empty-list-state";
import {
    useCreateDiscountCodeEmailActionMutation,
    useDeleteDiscountCodeEmailActionMutation,
    useSaveDiscountCodeEmailActionMutation
} from "../../../../../../../../store/apiSlice";
import {ToastContainer} from "react-toastify";
import {formatDate} from "../../../../../../../../utils/date";
import {EventTabs} from "../../../../../../../../components/event-tabs";
import Link from "next/link";
import useProduct from "../../../../../../../../hooks/product";
import {useToastErrorHandler} from "../../../../../../../../hooks/toast-error-handler";

export default function Page({params}: any) {
    const product = useProduct(params.productId)
    const {discountEmailActions, refetch} = useDiscountEmailActions(params.discountId)
    const [discountEmailAction, setDiscountEmailAction] = useState<DiscountEmailAction>()
    const [showAddModal, setShowAddModal] = useState(false)
    const [add] = useCreateDiscountCodeEmailActionMutation()
    const [save] = useSaveDiscountCodeEmailActionMutation()
    const [doDelete] = useDeleteDiscountCodeEmailActionMutation()

    const deleteHandler = useToastErrorHandler(async (id: string) => {
        await doDelete(id).unwrap()
        refetch()
    }, "Successfully deleted")

    const updateHandler = useToastErrorHandler(async (values: DiscountEmailActionValues) => {
        await save(values).unwrap()
        refetch()
        setDiscountEmailAction(undefined)
    }, "Successfully updated")

    const addHandler = useToastErrorHandler(async (values: DiscountEmailActionValues) => {
        await add(values).unwrap()
        refetch()
        setShowAddModal(false)
    }, "Successfully created")

    if (!discountEmailActions || !product) return <div>Loading...</div>
    return <div>
        <EventTabs activeId={"discounts"} product={product}/>
        <div className="text-sm breadcrumbs mb-2">
            <ul>
                <li><Link href={"/admin/events"}>Manage Events</Link></li>
                <li><Link href={`/admin/events/${product.id}/discounts`}>Promo Codes for {product?.title}</Link></li>
            </ul>
        </div>
        <PageName title={"Promo Code Emails"}/>
        <TableActionHeader
            title={"Emails"}
            linkText={"Add Email"}
            onClick={() => setShowAddModal(true)}
            description={"These are emails that get sent out when a customer applies this promo code."}/>


        {discountEmailActions.length !== 0 ? <TableWrapper>
            <thead className="bg-gray-50">
                <TableColumn>Name</TableColumn>
                <TableColumn>Created</TableColumn>
                <TableColumn>Delete</TableColumn>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
                {discountEmailActions.map(d => <tr key={d.id}>
                    <TableColumn><button className={"btn-link"} onClick={() => setDiscountEmailAction(d)}>{d.name}</button></TableColumn>
                    <TableColumn>{formatDate(d.created_at)}</TableColumn>
                    <TableColumn><button onClick={() => deleteHandler(d.id as string)} className={"btn btn-error btn-xs"}>Delete</button></TableColumn>
                </tr>)}
            </tbody>
        </TableWrapper>: <EmptyListState list={discountEmailActions} message={'No discount emails are setup.'}/>}

        {discountEmailAction && <DiscountEmailActionFormFields onSubmit={updateHandler}
                                       onClose={() => setDiscountEmailAction(undefined)}
                                       initialValues={ {...discountEmailAction, discountId: params.discountId} }
                                       submitButtonText={'Update'}
                                       mode={FormModes.UPDATE}/>}

        {showAddModal && <DiscountEmailActionFormFields onSubmit={addHandler}
                                                               onClose={() => setShowAddModal(false)}
                                                               initialValues={ {
                                                                   enabled: true,
                                                                   content: '',
                                                                   format: 'html',
                                                                   name: '',
                                                                   subject: '',
                                                                   discountId: params.discountId,
                                                                   created_at: new Date(),
                                                               } }
                                                               submitButtonText={'Add'}
                                                               mode={FormModes.CREATE}/>}

        <ToastContainer/>

    </div>
}