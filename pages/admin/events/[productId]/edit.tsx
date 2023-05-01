import * as React from 'react';
import {ReactElement, useEffect, useState} from 'react';
import {useLazyGetProductQuery, useUpdateEventMutation} from "../../../../store/apiSlice";
import {useAppDispatch} from "../../../../store/store";
import {addError, addSuccess} from "../../../../store/messages-slice";
import {useSearchParams} from "next/navigation";
import {useMedusa} from "../../../../hooks/medusa";
import {isProduct} from "../../../../guards/isProduct";
import AdminLayout from "../../../../components/layout/admin-layout";
import {NextPageWithLayout} from "../../../_app";
import {EventFormFields, EventValues, multiplyAmountsBy100} from "../../../../components/forms/event-form-fields";
import {getShowtime} from "../../../../transformers/getProduct";
import {Product} from "../../../../models/models";
import Head from "next/head";
import {scrollToTop} from "../../../../utils/scroll-to-top";
import Link from "next/link";
import {formatDate} from "../../../../utils/date";
import dayjs from "dayjs";
import {validateImage} from "../../../../utils/validate-image";

const Page: NextPageWithLayout = () => {
    const searchParams = useSearchParams()
    const productId = searchParams.get("productId")
    const [updateEvent] = useUpdateEventMutation();
    const dispatch = useAppDispatch();
    const {medusa} = useMedusa()

    const [getProduct] = useLazyGetProductQuery()
    const [initialValues, setInitialValues] = useState<EventValues>()

    const update = async (values: EventValues) => {
        try {
            // only if new image uploaded which is when the value is an object
            // representing the file input
            if ( !(await validateImage(dispatch, medusa, values)) ) return
            const event = await updateEvent({productId, product: multiplyAmountsBy100(values)}).unwrap()
            setInitialValues(event)
            dispatch(addSuccess("Event updated"))
            scrollToTop()
        } catch (e: any) {
            dispatch(addError(e.data.error))
            window.scrollTo(0, 0)
        }
    }

    const productToInitialValues = (product: Product): EventValues => {
        return {
            id: product.id,
            description: product.description as string,
            serviceFeeValue: product.serviceFeeValue/100,
            status: product.status,
            accountId: product.account.id,
            thumbnail: product.thumbnail,
            title: product.title,
            currencyCode: product.variants[0].prices[0].currency_code,
            venueArrangementId: product.venueArrangement.id,
            productCategoryId: product.categories && product.categories.length !== 0 ? product.categories[0].id : '',
            participantEmail: '',
            participantName: '',
            shows: product.variants.map(v => { return {
                price: v.prices[0].amount/100,
                title: v.title !== formatDate(new Date(getShowtime(product, v)).toString()) ? v.title : '',
                startDateTime: getShowtime(product, v),
                startDateTimeDate: new Date(getShowtime(product, v)),
                variantId: v.id,
                participants: v.variantParticipants.filter( (vp) => vp.role !== 'headliner').map(vp => vp.participant),
                headliners: v.variantParticipants.filter( (vp) => vp.role === 'headliner').map(vp => vp.participant)

            }}).sort( (a, b) => dayjs(a.startDateTimeDate).isAfter(b.startDateTimeDate) ? 1 : -1),
        }
    }

    useEffect(() => {
        if (!productId) return;
        const load = async () => {
            const result = (await getProduct(productId as string)).data
            if (isProduct(result)) {
                setInitialValues(productToInitialValues(result))
            }
        }
        load()
    }, [productId, getProduct])

    if (!initialValues) return <>Loading...</>
    return <div>
        <Head>
            <title>Edit Event</title>
        </Head>
        <div className="text-sm breadcrumbs">
            <ul>
                <li><Link href={"/admin/events"}>Manage Events</Link></li>
                <li>Edit {initialValues.title}</li>
            </ul>
        </div>
        <EventFormFields onSubmit={update} submitButtonText={"Update Event"} initialValues={initialValues}/></div>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Edit Event"}>
            {page}
        </AdminLayout>
    )
}
