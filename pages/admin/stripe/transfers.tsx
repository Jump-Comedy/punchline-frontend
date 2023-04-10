import {NextPageWithLayout} from "../../_app";
import * as React from "react";
import {ReactElement, useCallback, useEffect} from "react";
import AdminLayout from "../../../components/layout/admin-layout";
import {useLazyGetTransfersForConnectedAccountQuery} from "../../../store/apiSlice";
import Head from "next/head";
import {formatAmount} from "../../../utils/price";
import {formatOffsetDate} from "../../../utils/date";
import {UnknownCountInput, UnknownCountList, useUnknownCountList} from "../../../hooks/unknown-count-list";
import UnknownCountListPaginate from "../../../components/unknown-count-list-paginate";
import {BeatLoader} from "react-spinners";
import {PaymentTabs} from "../../../components/payment-tabs";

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

    const loadItems = useCallback(() => (async (input: UnknownCountInput): Promise<UnknownCountList<any>> => {
        return (await getTransfersForConnectedAccount(input)).data as UnknownCountList<any>
    }), [getTransfersForConnectedAccount])
    const {offset, items, paginate} = useUnknownCountList({loadItems})

    useEffect(() => {
        loadItems()
    }, [loadItems])


    return <>
        <Head>
            <title>Transfers</title>
        </Head>
        <PaymentTabs activeId={"payment-history"}/>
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
            <UnknownCountListPaginate paginate={paginate} offset={offset}/>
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