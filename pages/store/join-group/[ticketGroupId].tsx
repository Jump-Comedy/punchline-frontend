import React, {ReactElement, useEffect, useState} from "react";
import Head from "next/head";
import {useRouter} from "next/router";
import {useJoinTicketGroupMutation, useLazyGetTicketGroupQuery} from "../../../store/apiSlice";
import {isTicketGroup} from "../../../guards/isTicketGroup";
import StoreLayout from "../../../components/layout/store-layout";
import {NextPageWithLayout} from "../../_app";
import {TextInput} from "../../../components/forms/text-input";
import {Order} from "@medusajs/medusa";
import {Form, Formik} from "formik";
import Image from "next/image";
import {getVariantDisplayTitle} from "../../../components/variant-info";
import {Ticket, TicketGroup} from "../../../models/models";
import {addError} from "../../../store/messages-slice";
import {useAppDispatch} from "../../../store/store";
import {scrollToTop} from "../../../utils/scroll-to-top";
import CustomerBasicInfo from "../../../components/customer-basic-info";

export type JoinTicketGroupValues = {
    email: string
    displayOrderId: string,
    ticketGroupId: string
}

const orderEmails = (tickets: Ticket[]) => {
    const customers = tickets.map(t => t.order.customer)
    const map = new Map(customers.map(pos => [pos.id, pos]));
    const uniques = [...map.values()];
    return uniques.map(u => <CustomerBasicInfo key={u.id} avoidEmail={true} customer={u}/>)
}
const Page: NextPageWithLayout = () => {
    const router = useRouter()
    const {ticketGroupId} = router.query
    const [ticketGroup, setTicketGroup] = useState<TicketGroup>()
    const [getTicketGroup] = useLazyGetTicketGroupQuery()
    const [joinTicketGroup] = useJoinTicketGroupMutation()
    const [joinedSuccessfully, setJoinedSuccessfully] = useState(false)
    const dispatch = useAppDispatch()

    useEffect(() => {
        if (!ticketGroupId) return
        const load = async () => {
            const data = await getTicketGroup(ticketGroupId as string).unwrap()
            if (isTicketGroup(data)) {
                setTicketGroup(data)
            }
        }
        load()
    }, [ticketGroupId])

    if (!ticketGroup) return <div>Loading...</div>
    return <>
        <Head>
            <title>Join Group</title>
        </Head>
        <h1 className={"text-3xl mb-6"}>Join Group</h1>
        <div className={"flex w-full gap-4 mb-4"}>
            <div className="avatar">
                <div className="w-24 rounded-xl">
                    <Image alt={ticketGroup.tickets[0].productVariant.product.title} src={ticketGroup.tickets[0].productVariant.product.thumbnail as string} width={200} height={200} />
                </div>
            </div>
            <div>
                <div className={"text-2xl"}>
                {ticketGroup.tickets[0].productVariant.product.title}
                </div>
                <div className={"text-gray-500"}>
                    {getVariantDisplayTitle(ticketGroup.tickets[0].productVariant, false)}
                </div>
            </div>
        </div>
        {!joinedSuccessfully && <div>
            <p className={"mb-2"}>
                <span className={"font-bold"}>{orderEmails(ticketGroup.tickets)}</span> has invited you to sit together with {ticketGroup.tickets.length == 1 ? <>them</> : <>their party of {ticketGroup.tickets.length}</>}.
            </p>
        <p className={"mb-2"}>
            Enter your order information below to join them - this information can be found in the order confirmation email you received.
        </p>
        <Formik initialValues={{ticketGroupId: ticketGroupId as string, email: '', displayOrderId: ''}} onSubmit={async (values: JoinTicketGroupValues) => {
            try {
                values.ticketGroupId = ticketGroup.id
                await joinTicketGroup(values).unwrap()
                setJoinedSuccessfully(true)
            } catch (e: any) {
                scrollToTop()
                dispatch(addError(e.data.error))
            }
        }
        }>{props =>
        <Form>
                <div className="mb-3">
                    <div className="form-control w-full max-w-md">
                        <TextInput label={`Email`} name={`email`} type="text"
                                   className="input input-bordered w-full max-w-md"/>
                    </div>
                </div>
                <div className="mb-3">
                    <div className="form-control w-full max-w-md">
                        <TextInput label={`Order ID`} name={`displayOrderId`} type="text"
                                   className="input input-bordered w-full max-w-md"/>
                    </div>
                </div>
                <div className="mb-3">
                    <button type={"submit"} className="w-full md:w-24 btn btn-primary">Submit</button>
                </div>
            </Form>}
        </Formik></div>}
        {joinedSuccessfully && <div>You have successfully joined the party!</div>}
    </>
}
export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return <StoreLayout><div className="max-w-2xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:max-w-7xl lg:px-8">{page}</div></StoreLayout>
}
