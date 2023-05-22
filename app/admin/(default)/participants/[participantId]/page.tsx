"use client";
import {useLazyGetParticipantQuery, useUpdateParticipantMutation} from "../../../../../store/apiSlice";
import {useAppDispatch} from "../../../../../store/store";
import {useMedusa} from "../../../../../hooks/medusa";
import {addError, addSuccess} from "../../../../../store/messages-slice";
import {scrollToTop} from "../../../../../utils/scroll-to-top";
import Head from "next/head";
import {ParticipantFormFields, ParticipantValues} from "../../../../../components/participant-form-fields";
import * as React from "react";
import {useEffect, useState} from "react";
import {isParticipant} from "../../../../../guards/isParticipant";
import {PageName} from "../../../../../components/page-name";

export default function Page({params}: any) {
    const [getParticipant] = useLazyGetParticipantQuery()
    const [updateParticipant] = useUpdateParticipantMutation();
    const [initialValues, setInitialValues] = useState<ParticipantValues>()
    const dispatch = useAppDispatch();
    const {medusa} = useMedusa();

    useEffect(() => {
        if (!params.participantId) return;
        const load = async () => {
            const result = (await getParticipant(params.participantId)).data
            if (isParticipant(result)) {
                setInitialValues({...result })
            }
        }
        load()
    }, [params.participantId, params.participantId, getParticipant])

    const submit = async (values: any) => {
        try {
            if ( !(typeof values.picture === 'string') && values.picture !== null ) {
                const imageResult = await medusa.admin.uploads.create(values.picture)
                if (imageResult.uploads && imageResult.uploads.length !== 0) {
                    values.picture = imageResult.uploads[0].url;
                }
            }
            await updateParticipant(values).unwrap()
            dispatch(addSuccess("Comic successfully updated"))
            scrollToTop()
        } catch (e: any) {
            dispatch(addError(e.data.error))
            scrollToTop()
        }
    }

    if (!initialValues) return <>Loading...</>
    return <>
        <Head>
            <title>Create Comic</title>
        </Head>
        <PageName title={"Edit Comic"}/>
        <ParticipantFormFields onSubmit={submit} initialValues={initialValues} submitButtonText={"Save Comic"}/>
    </>
}
