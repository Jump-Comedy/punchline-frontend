"use client"
import {PageName} from "../../../../../../components/page-name";
import TableWrapper from "../../../../../../components/tables/table-wrapper";
import TableColumn from "../../../../../../components/tables/table-column";
import {useGetOrderDetailQuery} from "../../../../../../store/apiSlice";
import {toShowtime} from "../../../../../../utils/date";
import {Form, Formik} from "formik";
import Button from "../../../../../../components/forms/button";
import {useMedusa} from "../../../../../../hooks/medusa";
import {useAppDispatch} from "../../../../../../store/store";
import {addError, addSuccess, clearMessages} from "../../../../../../store/messages-slice";

export default function Page({params}: any) {

    const {data: order} = useGetOrderDetailQuery(params.orderId)
    const {medusa} = useMedusa()
    const dispatch = useAppDispatch()

    if (!order) return <div>Loading...</div>
    return <>
        <PageName title={"Request Refund"}/>
        <Formik enableReinitialize={true} onSubmit={( async (values) => {
            dispatch(clearMessages())
            const quantity = values.quantity[values.submittingIndex]
            const itemId = values.itemId[values.submittingIndex]
            console.log("hi ", quantity, itemId)
            try {
                await medusa.returns.create({
                    order_id: order.id,
                    items: [{quantity: parseInt(quantity as unknown as string), item_id: itemId}]
                })
                dispatch(addSuccess("Refund request sent."))
            } catch (e: any) {
                dispatch(addError("Problem sending request."))
            }
        })} initialValues={ {
            itemId: order.items.map(i => i.id),
            quantity: order.items.map(i => 0),
            submittingIndex: -1
        }  }>{props =>  <Form>
        <TableWrapper>
            <thead>
            <tr>
                <TableColumn heading={true}>Show</TableColumn>
                <TableColumn heading={true}>Showtime</TableColumn>
                <TableColumn heading={true}>Quantity</TableColumn>
            </tr>
            </thead>
            <tbody>
            {order.items.map((i, idx) => <tr key={i.id}>
                <TableColumn>{i.title}</TableColumn>
                <TableColumn>{toShowtime(i.variant.options[0].value)}
                </TableColumn>
                <TableColumn>
                    {i.refundable !== 0 && <select name={`quantity[${idx}]`} onChange={ (e: any) => props.values.quantity[idx] = e.target.value}>
                        <option>Select Quantity</option>
                        {Array.from(Array(i.quantity - (i.returned_quantity ? i.returned_quantity : 0)), (e, i) =>
                            <option key={i} value={i+1}>{i+1}</option>
                        )}
                    </select>}
                    {i.returned_quantity && <div className={"text-gray-500"}>Refunded {i.returned_quantity}</div>}

                </TableColumn>
                <TableColumn>
                    <Button disabled={i.refundable !== 0} onClick={() => { props.values.submittingIndex = idx} } type={"submit"}>Request Refund</Button>
                    {i.refundable === 0 && <div className={"text-gray-500"}>Not refundable</div>}
                </TableColumn>

            </tr>)}
            </tbody>
        </TableWrapper>
           </Form>}</Formik>
    </>
}