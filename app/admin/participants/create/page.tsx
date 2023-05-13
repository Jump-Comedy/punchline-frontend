"use client";
import * as React from 'react';
import {useCreateParticipantMutation} from "../../../../store/apiSlice";
import {useAppDispatch} from "../../../../store/store";
import {addError, addSuccess} from "../../../../store/messages-slice";
import Head from "next/head";
import {scrollToTop} from "../../../../utils/scroll-to-top";
import {useMedusa} from "../../../../hooks/medusa";
import {ParticipantFormFields, ParticipantValues} from "../../../../components/participant-form-fields";
import {PageName} from "../../../../components/page-name";

export const defaultParticipantInitialValues: ParticipantValues = {
    name: '',
    profile: '',
    picture: '',
    instagramProfile: '',
    twitterProfile: '',
    tiktokProfile: '',
    slug: ''
}

export default function Page() {

    const [createParticipant] = useCreateParticipantMutation();
    const dispatch = useAppDispatch();
    const {medusa} = useMedusa();

    const submit = async (values: any) => {
        try {
            const imageResult = await medusa.admin.uploads.create(values.picture)
            if (imageResult.uploads && imageResult.uploads.length !== 0) {
                values.picture = imageResult.uploads[0].url;
            }
            await createParticipant(values).unwrap()
            dispatch(addSuccess("Comic successfully created"))
            scrollToTop()
        } catch (e: any) {
            dispatch(addError(e.data.error))
            scrollToTop()
        }
    }

    return <>
        <Head>
            <title>Create Comic</title>
        </Head>
        <PageName title={"Create Comic"}/>
        <ParticipantFormFields onSubmit={submit} initialValues={defaultParticipantInitialValues} submitButtonText={"Create Comic"}/>
        </>
}
