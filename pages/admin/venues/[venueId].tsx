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
import {useRouter} from "next/router";
import {isVenue} from "../../../guards/isVenue";
import {Venue} from "../../../models/models";

const Page: NextPageWithLayout = () => {
    const router = useRouter()
    const {venueId} = router.query
    const [updateVenue] = useUpdateVenueMutation();
    const [getVenue] = useLazyGetVenueQuery()
    const dispatch = useAppDispatch();
    const [initialValues, setInitialValues] = useState<VenueValues>()


    const submit = async (values: VenueValues) => {
        try {
            const updated = await updateVenue(values).unwrap()
            setInitialValues(venueToInitialValues(updated))
            dispatch(addSuccess("Venue successfully updated"))
            scrollToTop()
        } catch (e: any) {
            dispatch(addError(e.data.error))
        }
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
            city: venue.city,
            id: venue.id
        }
    }
    if (!initialValues) return <>Loading...</>
    return <>
        <Head>
            <title>Create User</title>
        </Head>
        <VenueFormFields initialValues={initialValues as VenueValues} submitButtonText={"Update Venue"} onSubmit={submit}/>
    </>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Update Venue"}>
            {page}
        </AdminLayout>
    )
}