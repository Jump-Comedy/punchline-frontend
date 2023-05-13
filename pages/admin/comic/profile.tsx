import * as React from 'react';
import {ReactElement, useEffect, useState} from 'react';
import {useLazyGetParticipantUserQuery, useUpdateParticipantUserMutation} from "../../../store/apiSlice";
import {useAppDispatch} from "../../../store/store";
import {addError, addSuccess} from "../../../store/messages-slice";
import AdminLayout from "../../../components/layout/admin-layout";
import {NextPageWithLayout} from "../../_app";
import Head from "next/head";
import {scrollToTop} from "../../../utils/scroll-to-top";
import {useMedusa} from "../../../hooks/medusa";
import {ParticipantFormFields, ParticipantValues} from "../../../components/participant-form-fields";
import {defaultParticipantInitialValues} from "../../../app/admin/participants/create/create";
import {isParticipant} from "../../../guards/isParticipant";

const Page: NextPageWithLayout = () => {

    const [getParticipantUser] = useLazyGetParticipantUserQuery();
    const [updateParticipantUser] = useUpdateParticipantUserMutation()
    const dispatch = useAppDispatch();
    const {medusa} = useMedusa();
    const [initialValues, setInitialValues] = useState<ParticipantValues>()


    useEffect(() => {
        const load = async () => {
            const result = await getParticipantUser()
            if (isParticipant(result.data)) {
                setInitialValues({...result.data })
            } else {
                setInitialValues(defaultParticipantInitialValues)
            }
        }
        load()
    }, [getParticipantUser])

    const submit = async (values: any) => {
        try {
            if ( !(typeof values.picture === 'string') && values.picture !== null ) {
                const imageResult = await medusa.admin.uploads.create(values.picture)
                if (imageResult.uploads && imageResult.uploads.length !== 0) {
                    values.picture = imageResult.uploads[0].url;
                }
            }
            await updateParticipantUser(values).unwrap()
            dispatch(addSuccess("Profile updated"))
            scrollToTop()
        } catch (e: any) {
            dispatch(addError(e.data.error))
            scrollToTop()
        }
    }

    if (initialValues === undefined) return <>Loading...</>
    return <>
        <Head>
            <title>Update Profile</title>
        </Head>
        <ParticipantFormFields onSubmit={submit} initialValues={initialValues} submitButtonText={"Update Profile"}/>
    </>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Update Profile"}>
            {page}
        </AdminLayout>
    )
}