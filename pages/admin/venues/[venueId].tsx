import * as React from 'react';
import {ReactElement, useEffect, useState} from 'react';
import {useLazyGetVenueQuery, useUpdateVenueMutation} from "../../../store/apiSlice";
import {useAppDispatch} from "../../../store/store";
import {addError, addSuccess} from "../../../store/messages-slice";
import AdminLayout from "../../../components/layout/admin-layout";
import {NextPageWithLayout} from "../../_app";
import Head from "next/head";
import {scrollToTop} from "../../../utils/scroll-to-top";
import {VenueFormFields, VenueValues} from "../../../components/forms/venue-form-fields";
import {useSearchParams} from "next/navigation";
import {isVenue} from "../../../guards/isVenue";
import Link from "next/link";
import {useMedusa} from "../../../hooks/medusa";
import {Venue} from "../../../models/models";

const Page: NextPageWithLayout = () => {
    const searchParams = useSearchParams();
    const venueId = searchParams.get("venueId")
    const [updateVenue] = useUpdateVenueMutation();
    const [getVenue] = useLazyGetVenueQuery()
    const dispatch = useAppDispatch();
    const [initialValues, setInitialValues] = useState<VenueValues>()
    const {medusa} = useMedusa();


    const submit = async (values: VenueValues) => {
        try {
            if ( !(typeof values.picture === 'string') && values.picture !== null ) {
                const imageResult = await medusa.admin.uploads.create(values.picture)
                if (imageResult.uploads && imageResult.uploads.length !== 0) {
                    values.picture = imageResult.uploads[0].url;
                }
            }
            const updated = await updateVenue(values).unwrap()
            setInitialValues(venueToInitialValues(updated))
            dispatch(addSuccess("Venue successfully updated"))
        } catch (e: any) {
            dispatch(addError(e.data.error))
        }
        scrollToTop()
    }

    useEffect(() => {
        if (!venueId) return;
        const load = async () => {
            const result = (await getVenue(venueId as string)).data
            if (isVenue(result)) {
                setInitialValues(venueToInitialValues(result))
            }
        }
        load()
    }, [venueId, getVenue])

    const venueToInitialValues = (venue: Venue): VenueValues => {
        return {
            slug: venue.slug,
            capacity: venue.arrangements[0].sections[0].seatingGroups[0].capacity,
            address: venue.address,
            phone: venue.phone,
            postalCode: venue.postalCode,
            name: venue.name,
            province: venue.province,
            country: venue.country,
            city: venue.city.id,
            id: venue.id,
            picture: venue.picture,
            twitterProfile: venue.twitterProfile,
            instagramProfile: venue.instagramProfile,
            tiktokProfile: venue.tiktokProfile,
            timezone: venue.timezone,
            ticketStrategy: venue.ticketStrategy
        }
    }
    if (!initialValues) return <>Loading...</>
    return <>
        <Head>
            <title>Edit Venue</title>
        </Head>
        <div className="text-sm breadcrumbs">
            <ul>
                <li><Link href={"/admin/venues/list"}>Manage Venues</Link></li>
                <li>Edit {initialValues.name}</li>
            </ul>
        </div>
        <VenueFormFields initialValues={initialValues as VenueValues} submitButtonText={"Update Venue"} onSubmit={submit}/>
    </>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Edit Venue"}>
            {page}
        </AdminLayout>
    )
}