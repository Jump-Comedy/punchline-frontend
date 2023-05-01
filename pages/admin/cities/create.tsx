import * as React from 'react';
import {ReactElement} from 'react';
import {useAddCityMutation} from "../../../store/apiSlice";
import {useAppDispatch} from "../../../store/store";
import {addError, addSuccess} from "../../../store/messages-slice";
import AdminLayout from "../../../components/layout/admin-layout";
import {NextPageWithLayout} from "../../_app";
import Head from "next/head";
import {scrollToTop} from "../../../utils/scroll-to-top";
import Link from "next/link";
import {useMedusa} from "../../../hooks/medusa";
import {CityFormFields, CityValues} from "../../../components/city-form-fields";
import {validateImage} from "../../../utils/validate-image";

const initialValues: CityValues = {
    name: '',
    slug: '',
    thumbnail: '',
}
const Page: NextPageWithLayout = () => {

    const [addCity] = useAddCityMutation();
    const dispatch = useAppDispatch();
    const {medusa} = useMedusa();

    const submit = async (values: CityValues) => {
        try {
            if ( !(await validateImage(dispatch, medusa, values)) ) return
            await addCity(values).unwrap()
            dispatch(addSuccess("City successfully created"))
        } catch (e: any) {
            dispatch(addError(e.data.error))
        }
        scrollToTop()
    }

    return <>
        <Head>
            <title>Create City</title>
        </Head>
        <div className="text-sm breadcrumbs">
            <ul>
                <li><Link href={"/admin/cities/list"}>Manage Cities</Link></li>
                <li>Create Event</li>
            </ul>
        </div>
        <CityFormFields initialValues={initialValues} submitButtonText={"Create Venue"} onSubmit={submit}/>
    </>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Create City"}>
            {page}
        </AdminLayout>
    )
}