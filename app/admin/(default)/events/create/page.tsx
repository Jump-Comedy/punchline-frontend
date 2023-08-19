"use client"
import * as React from 'react';
import {ReactElement, useEffect} from 'react';
import {
    useAddEventMutation,
    useGetAccountsQuery,
    useGetProductCategoriesForUserQuery
} from "../../../../../store/apiSlice";
import {useAppDispatch} from "../../../../../store/store";
import {addError, addSuccess} from "../../../../../store/messages-slice";
import {useMedusa} from "../../../../../hooks/medusa";
import {NextPageWithLayout} from "../../../../../pages/_app";
import AdminLayout from "../../../../../components/layout/admin-layout";
import {EventFormFields, EventValues, multiplyAmountsBy100} from "../../../../../components/forms/event-form-fields";
import {useRouter} from "next/navigation";
import Head from "next/head";
import Link from "next/link";
import {validateImage} from "../../../../../utils/validate-image";


const initialValues: EventValues = {
    currencyCode: 'cad',
    title: '',
    description: '',
    shows: [{headliners: [], startDateTimeDate: new Date(), startDateTime: '', title: '', price: 10, variantId: "", participants: []}],
    thumbnail: 'https://i.imgur.com/Z4mnGwR.png',
    status: "draft",
    accountId: '',
    productCategoryId: '',
    participantName: '',
    participantEmail: '',
    handle: null,
    orderCount: 0,
    paymentStrategy: 'instant-payments',
    eligibleForContestGiveaway: false
}

const Page: NextPageWithLayout = () => {
    const {data: productCategories = []} = useGetProductCategoriesForUserQuery({topLevel: false})
    const {data: accounts = []} = useGetAccountsQuery()
    const [addEvent] = useAddEventMutation();
    const dispatch = useAppDispatch();
    const {medusa} = useMedusa();
    const router = useRouter()

    const createEvent = async (values: EventValues) => {
        try {
            if ( !(await validateImage(dispatch, medusa, values)) ) return
            const event = await addEvent(multiplyAmountsBy100(values)).unwrap()
            router.push(`/admin/events/${event.id}/edit`);
            dispatch(addSuccess("Event successfully created"))

        } catch (e: any) {
            dispatch(addError(e.data.error))
            window.scrollTo(0, 0)
        }
    }

    useEffect(() => {
        if (accounts.length === 0 || productCategories.length === 0) {
            return;
        }
        initialValues.accountId = accounts[0].id
        initialValues.productCategoryId = productCategories[0].id

    }, [productCategories, accounts])

    if (accounts.length === 0 || productCategories.length === 0) return <div>Loading...</div>
    return <>
        <Head>
            <title>Create Event</title>
        </Head>
        <div className="text-sm breadcrumbs">
            <ul>
                <li><Link href={"/admin/events"}>Manage Events</Link></li>
                <li>Create Event</li>
            </ul>
        </div>
        <EventFormFields submitButtonText={"Create Event"} initialValues={initialValues} onSubmit={createEvent}/></>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Create Event"}>
            {page}
        </AdminLayout>
    )
}