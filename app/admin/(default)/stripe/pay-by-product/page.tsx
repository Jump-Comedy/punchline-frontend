"use client";
import * as React from "react";
import {useEffect, useState} from "react";
import {
    useCashOutMutation,
    useLazyGetPaymentInfoByProductIdQuery,
    useLazyGetProductsToManageQuery
} from "../../../../../store/apiSlice";
import {Product} from "@medusajs/medusa";
import {SelectInput} from "../../../../../components/forms/select-input";
import {isProductPaymentInfo, ProductPaymentInfo} from "../../../../../models/models";
import {Form, Formik} from "formik";
import {useAppDispatch} from "../../../../../store/store";
import {addError, addSuccess} from "../../../../../store/messages-slice";
import {BeatLoader} from "react-spinners";
import {PaymentTabs} from "../../../../../components/payment-tabs";
import {formatAmountOnly} from "../../../../../utils/price";
import {PageName} from "../../../../../components/page-name";
import {useSelector} from "react-redux";
import {selectAccount} from "../../../../../store/account-slice";

type CashOutValues = {
    productId: string
    amount?: number
}
export default function Page() {
    const [getProducts] = useLazyGetProductsToManageQuery()
    const [products, setProducts] = useState<Product[]>()
    const [productPaymentInfo, setProductPaymentInfo] = useState<ProductPaymentInfo>()
    const [getPaymentInfoByProductId] = useLazyGetPaymentInfoByProductIdQuery()
    const [cashOutAmount, setCashOutAmount] = useState(0)
    const [cashOut] = useCashOutMutation()
    const [retrieveLoading, setRetrieveLoading] = useState(false)
    const [cashOutLoading, setCashOutLoading] = useState(false)
    const account = useSelector(selectAccount)

    const dispatch = useAppDispatch()
    useEffect(() => {
        if (!account) return
        const load = async () => {
            const products = await getProducts({offset: 0, limit: 25, accountId: account.id})
            setProducts(products.data?.items)
        }
        load()
    }, [getProducts, account])

    const retrievePaymentInfo = async (values: CashOutValues) => {
        if (values.productId === 'Select an Event') return;
        setRetrieveLoading(true)
        const info = await getPaymentInfoByProductId(values.productId)
        setRetrieveLoading(false)
        if (info.isSuccess && isProductPaymentInfo(info.data)) {
            setProductPaymentInfo(info.data)
            setCashOutAmount(info.data.salesAmount - info.data.transferAmount)
        } else {
            dispatch(addError((info.error as any).data.error))
        }
    }

    const cashOutHandler = async (values: CashOutValues) => {
        if (!productPaymentInfo) return
        values.amount = cashOutAmount
        try {
            setCashOutLoading(true)
            await cashOut(values).unwrap()
            setCashOutLoading(false)
            setProductPaymentInfo(undefined)
            dispatch(addSuccess("Successfully cashed out"))
        } catch(e: any) {
            setCashOutLoading(false)
            dispatch(addError(e.data.error))
        }

    }

    return <>

        <PageName title={"Cash Out"}/>
        <PaymentTabs activeId={"cash-out"}/>

        {products && products.length !== 0 ? <Formik initialValues={{
        productId: '',
        amount: 0
    }} onSubmit={() => {}}>{props => <Form>
        <div className="mb-6">
            <div className="form-control w-full max-w-xs">
                <SelectInput label="Select an Event" className="select select-bordered"
                             name="productId" optionDisplayField="title"
                             onChange={ (e: any) => {
                                 props.values.productId = e.target.value;
                                 retrievePaymentInfo(props.values)
                             }}
                             optionValueField="id" defaultDisplay="Select an Event"
                             options={products}/>
            </div>
        </div>

        <div className="mb-6">{retrieveLoading && <BeatLoader color="#c41141"/>}</div>

        {!retrieveLoading && productPaymentInfo &&
            <><div className="mb-6">
                <p className={"mt-10"}>Amounts reflect transactions starting from Feb 17, 2023.</p>
                <div className="stats shadow">
                    <div className="stat">
                        <div className="stat-title">Total Sales</div>
                        <div className="stat-value">${formatAmountOnly(productPaymentInfo.salesAmount)}</div>
                    </div>
                    <div className="stat">
                        <div className="stat-title">Total Paid</div>
                        <div className="stat-value">${formatAmountOnly(productPaymentInfo.transferAmount)}</div>
                    </div>
                </div>
            </div>
            <div className="mb-6">
                {!cashOutLoading && cashOutAmount !== 0 && <button className="btn" onClick={() => cashOutHandler(props.values)} type={"button"}>Cash Out ${formatAmountOnly(cashOutAmount)}</button>}
                {cashOutLoading &&  <div className="mb-6"><BeatLoader color="#c41141"/></div>}

                {cashOutAmount == 0 && <p>There is nothing to cash out.</p>}
            </div></>}</Form>}
        </Formik> : <div className={"mt-6"}>You have not listed any shows yet.</div>}</>
}
