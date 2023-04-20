import {NextPageWithLayout} from "../../_app";
import * as React from "react";
import {ReactElement, useCallback, useEffect, useState} from "react";
import AdminLayout from "../../../components/layout/admin-layout";
import {useGetPaymentAccountsQuery, useLazyGetTransfersForConnectedAccountQuery} from "../../../store/apiSlice";
import Head from "next/head";
import {formatAmount} from "../../../utils/price";
import {formatOffsetDate} from "../../../utils/date";
import {
    defaultUnknownListInput,
    UnknownCountInput,
    UnknownCountList,
    useUnknownCountList
} from "../../../hooks/unknown-count-list";
import UnknownCountListPaginate from "../../../components/unknown-count-list-paginate";
import {BeatLoader} from "react-spinners";
import {PaymentTabs} from "../../../components/payment-tabs";
import {SelectInput} from "../../../components/forms/select-input";
import {Form, Formik} from "formik";

type PaymentAccountOption = {
    name: string
    id: string
}

const getDescription = (obj: any) => {
    if (obj.description) {
        return obj.description
    } else if (obj.metadata && obj.metadata.productId && obj.metadata.type === 'sale') {
        return <div className="badge badge-primary">sale</div>
    } else if (obj.metadata && obj.metadata.type) {
        return <div className="badge badge-secondary">{obj.metadata.type}</div>
    } else {
        return <div className="badge badge-ghost">n/a</div>
    }
}
const Page: NextPageWithLayout = () => {
    const [getTransfersForConnectedAccount, result] = useLazyGetTransfersForConnectedAccountQuery()
    const {data: user} = useGetPaymentAccountsQuery()
    const [paymentAccountOptions, setPaymentAccountOptions] = useState<PaymentAccountOption[]>([])
    const [paymentAccountSelectedOption, setPaymentAccountSelectedOption] = useState({})
    const [offset, setOffset] = useState("")
    const [items, setItems] = useState<any[]>()

    const paginate = async (input: UnknownCountInput, extraInput: any) => {
        const list = (await getTransfersForConnectedAccount({...input, ...extraInput})).data
        if (list && list.items) {
            setItems(list.items)
            if (list.hasMore) {
                setOffset(list.items[list.items.length-1][list.offsetField])
            } else {
                setOffset("")
            }
        }
    }

    useEffect(() => {
        if (!user) return
        const options = user.accounts.map(account => account.paymentDestinations).flat().map((pd) => ({
            name: `${pd.paymentAccountId} (${pd.currency})`,
            id: pd.paymentAccountId
        }))
        setPaymentAccountOptions(options)
    }, [user])

    return <>
        <Head>
            <title>Transfers</title>
        </Head>
        <PaymentTabs activeId={"payment-history"}/>
        <div className="mb-6">
            <div className="form-control w-full max-w-xs">
                <Formik initialValues={{}}
                        onSubmit={() => undefined}>{props =><Form><SelectInput label="Select an Account" className="select select-bordered"
                             name="paymentAccountId" optionDisplayField="name"
                             onChange={ (e: any) => {
                                 setPaymentAccountSelectedOption({paymentAccountId: e.target.value})
                                 paginate({offset}, {paymentAccountId: e.target.value})
                             }}
                             optionValueField="id" defaultDisplay="Select an Account"
                             options={paymentAccountOptions}/></Form>}</Formik>
            </div>
        </div>
        {result.isLoading && <BeatLoader color="#c41141"/>}
        {!result.isLoading && items && items.length === 0 && <div>No payments found.</div>}
        {!result.isLoading && items && items.length !== 0 && <div className="overflow-x-auto">
            <table className="table table-compact w-full">
                <thead>
                    <tr>
                    <th>Description</th>
                    <th>Amount</th>
                    <th>Created</th>
                </tr>
                </thead>
                <tbody>
        {items && items.map( (r: any, i) => <tr key={i}>
            <td>{getDescription(r)}</td>
            <td> {formatAmount(r.currency, r.amount)}</td>
            <td> <>{formatOffsetDate(r.created)}</> </td>
        </tr>)}
                </tbody>
        </table>
        </div>}
        <div className={"mt-4"}>
            {offset && <button className={"btn btn-accent"} onClick={() => paginate({offset}, paymentAccountSelectedOption)}>Next</button>}
        </div>
    </>
}
export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Payment History"}>
            {page}
        </AdminLayout>
    )
}