import * as React from 'react';
import {ReactElement} from 'react';
import {useAddVenueMutation} from "../../../store/apiSlice";
import {useAppDispatch} from "../../../store/store";
import {addError, addSuccess} from "../../../store/messages-slice";
import AdminLayout from "../../../components/layout/admin-layout";
import {NextPageWithLayout} from "../../_app";
import Head from "next/head";
import {scrollToTop} from "../../../utils/scroll-to-top";
import {VenueFormFields, VenueValues} from "../../../components/forms/venue-form-fields";
import Link from "next/link";
import {useMedusa} from "../../../hooks/medusa";

const initialValues: VenueValues = {
    name: '',
    address: '',
    city: '',
    province: '',
    country: 'CA',
    phone: '',
    capacity: 0,
    postalCode: '',
    slug: '',
    instagramProfile: '',
    twitterProfile: '',
    tiktokProfile: '',
    picture: '',
    timezone: '',
    ticketStrategy: ''
}
const Page: NextPageWithLayout = () => {

    const [addVenue] = useAddVenueMutation();
    const dispatch = useAppDispatch();
    const {medusa} = useMedusa();

    const submit = async (values: VenueValues) => {
        try {
            if ( !(typeof values.picture === 'string') && values.picture !== null ) {
                const imageResult = await medusa.admin.uploads.create(values.picture)
                if (imageResult.uploads && imageResult.uploads.length !== 0) {
                    values.picture = imageResult.uploads[0].url;
                }
            }
            await addVenue(values).unwrap()
            dispatch(addSuccess("Venue successfully created"))
        } catch (e: any) {
            dispatch(addError(e.data.error))
        }
        scrollToTop()
    }

    return <>
        <Head>
            <title>Create Venue</title>
        </Head>
        <div className="text-sm breadcrumbs">
            <ul>
                <li><Link href={"/admin/venues/list"}>Manage Venues</Link></li>
                <li>Create Event</li>
            </ul>
        </div>
        <VenueFormFields initialValues={initialValues} submitButtonText={"Create Venue"} onSubmit={submit}/>
        </>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Create Venue"}>
            {page}
        </AdminLayout>
    )
}