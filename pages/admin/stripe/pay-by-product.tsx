import {ReactElement, useEffect, useState} from "react";
import AdminLayout from "../../../components/layout/admin-layout";
import {NextPageWithLayout} from "../../_app";
import {
    useCashOutMutation,
    useLazyGetPaymentInfoByProductIdQuery,
    useLazyGetProductsToManageQuery
} from "../../../store/apiSlice";
import {Product} from "@medusajs/medusa";
import {SelectInput} from "../../../components/forms/select-input";
import * as React from "react";
import {isProductPaymentInfo, ProductPaymentInfo} from "../../../models/models";
import {Form, Formik} from "formik";
import {useAppDispatch} from "../../../store/store";
import {addError, addSuccess} from "../../../store/messages-slice";

type CashOutValues = {
    productId: string
    amount?: number
}
const Page: NextPageWithLayout = () => {
    const [getProducts] = useLazyGetProductsToManageQuery()
    const [products, setProducts] = useState<Product[]>()
    const [productPaymentInfo, setProductPaymentInfo] = useState<ProductPaymentInfo>()
    const [getPaymentInfoByProductId, getPaymentInfoByProductIdStatus] = useLazyGetPaymentInfoByProductIdQuery()
    const [cashOutAmount, setCashOutAmount] = useState(0)
    const [cashOut] = useCashOutMutation()
    const dispatch = useAppDispatch()
    useEffect(() => {
        const load = async () => {
            const products = await getProducts()
            setProducts(products.data)
        }
        load()
    }, [getProducts])

    const retrievePaymentInfo = async (values: CashOutValues) => {
        const info = await getPaymentInfoByProductId(values.productId)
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
            await cashOut(values).unwrap()
            dispatch(addSuccess("Successfully cashed out"))
        } catch(e: any) {
            dispatch(addError(e.data.error))
        }

    }

    if (!products || products.length === 0) return <div>No products</div>

    return <Formik initialValues={{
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

        {getPaymentInfoByProductIdStatus.isLoading && <div>Loading...</div>}

        {productPaymentInfo &&
            <><div className="mb-6">
                <div className="stats shadow">
                    <div className="stat">
                        <div className="stat-title">Total Sales</div>
                        <div className="stat-value">${productPaymentInfo.salesAmount/100}</div>
                    </div>
                    <div className="stat">
                        <div className="stat-title">Total Paid</div>
                        <div className="stat-value">${productPaymentInfo.transferAmount/100}</div>
                    </div>
                </div>
            </div>
            <div className="mb-6">

                {cashOutAmount !== 0 && <button className="btn" onClick={() => cashOutHandler(props.values)} type={"button"}>Cash Out ${cashOutAmount/100}</button>}

                {cashOutAmount == 0 && <p>There is nothing to cash out.</p>}
            </div></>}</Form>}
    </Formik>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Pay by Product"}>
            {page}
        </AdminLayout>
    )
}