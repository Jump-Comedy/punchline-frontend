"use client";
import {
    useLazyGetParticipantUserQuery,
    useUpdateParticipantMutation
} from "../../../../../store/apiSlice";
import {useAppDispatch} from "../../../../../store/store";
import {useMedusa} from "../../../../../hooks/medusa";
import {addError, addSuccess, clearMessages} from "../../../../../store/messages-slice";
import {scrollToTop} from "../../../../../utils/scroll-to-top";
import Head from "next/head";
import {ParticipantFormFields, ParticipantValues} from "../../../../../components/participant-form-fields";
import * as React from "react";
import {useEffect, useState} from "react";
import {isParticipant} from "../../../../../guards/isParticipant";
import {PageName} from "../../../../../components/page-name";

export default function Page() {
    const [getParticipantUser] = useLazyGetParticipantUserQuery();
    const [updateParticipant] = useUpdateParticipantMutation();
    const [initialValues, setInitialValues] = useState<ParticipantValues>()
    const dispatch = useAppDispatch();
    const {medusa} = useMedusa();

    useEffect(() => {
        const load = async () => {
            const result = await getParticipantUser().unwrap()
            if (isParticipant(result)) {
                setInitialValues({...result })
            }
        }
        load()
    }, [getParticipantUser])

    const submit = async (values: any) => {
        try {
            dispatch(clearMessages())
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
        <PageName title={"My Profile"}/>
        <p className={"mb-4 max-w-xl"}>
            Your comic page contains your socials, bio, any shows you&quot;re tagged in. You can add shows to your profile
            even if they are not sold on Jump. Do this by clicking on &ldquo;Create Event&rdquo; and when creating an event
            specify the link where people can buy tickets under &ldquo;Advanced Options&rdquo;.
        </p>
        <ParticipantFormFields onSubmit={submit} initialValues={initialValues} submitButtonText={"Update Profile"}/>
    </>
}
