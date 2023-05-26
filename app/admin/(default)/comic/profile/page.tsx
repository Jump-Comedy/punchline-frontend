"use client"
import * as React from 'react';
import {useEffect, useState} from 'react';
import {useLazyGetParticipantUserQuery, useUpdateParticipantUserMutation} from "../../../../../store/apiSlice";
import {useAppDispatch} from "../../../../../store/store";
import {addError, addSuccess, clearMessages} from "../../../../../store/messages-slice";
import Head from "next/head";
import {scrollToTop} from "../../../../../utils/scroll-to-top";
import {useMedusa} from "../../../../../hooks/medusa";
import {ParticipantFormFields, ParticipantValues} from "../../../../../components/participant-form-fields";
import {isParticipant} from "../../../../../guards/isParticipant";
import {defaultParticipantInitialValues} from "../../../../../utils/participant-initial-values";
import {PageName} from "../../../../../components/page-name";
import {ParticipantUser} from "../../../../../models/models";
import ComicProfileNotSetupMessage from "../../../../../components/comic-profile-not-setup-message";

export default function Page() {

    const [getParticipantUser] = useLazyGetParticipantUserQuery();
    const [updateParticipantUser] = useUpdateParticipantUserMutation()
    const dispatch = useAppDispatch();
    const {medusa} = useMedusa();
    const [initialValues, setInitialValues] = useState<ParticipantValues>()
    const [participantUser, setParticipantUser] = useState<ParticipantUser>()


    useEffect(() => {
        const load = async () => {
            const result = await getParticipantUser()
            console.log(" result is ", result.data)
            if (isParticipant(result.data)) {
                console.log("hi")
                setInitialValues({...result.data })
                setParticipantUser(result.data)
            } else {
                setInitialValues(defaultParticipantInitialValues)
            }
        }
        load()
    }, [getParticipantUser])

    const submit = async (values: any) => {
        dispatch(clearMessages())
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
        <div className={"flex flex-col gap-y-4"}>
        {participantUser && participantUser.user && !participantUser.user.paymentDestination && <ComicProfileNotSetupMessage/>}
        <div><PageName title={"Edit Comic Profile"}/>
        <p>
            This information shows up on your profile page. People will be reading this when deciding on how much to support.
        </p></div>
        <ParticipantFormFields onSubmit={submit} initialValues={initialValues} submitButtonText={"Update Profile"}/>
        </div>
    </>
}
