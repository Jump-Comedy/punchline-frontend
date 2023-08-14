"use client";
import {PageName} from "../../../../../components/page-name";
import {MarketingTabs} from "../../../../../components/mailing-list-tabs";
import {FileInput} from "../../../../../components/forms/file-input";
import * as React from "react";
import {useEffect, useState} from "react";
import {TextInput} from "../../../../../components/forms/text-input";
import {Form, Formik} from "formik";
import Image from "next/image";
import {useUpdateAccountSettingsMutation} from "../../../../../store/apiSlice";
import {toast} from "react-toastify";
import {toastOptions} from "../../../../../utils/toast-options";
import {uploadImage} from "../../../../../utils/validate-image";
import {useMedusa} from "../../../../../hooks/medusa";
import {useSelector} from "react-redux";
import {selectAccount, setAccount} from "../../../../../store/account-slice";
import {useAppDispatch} from "../../../../../store/store";
import ColorPicker from "../../../../../components/forms/color-picker";

export type BrandSettings = {
    id: string
    logoImage: string
    replyToEmail: string
    fromEmailName: string
    instagramUrl: string
    facebookUrl: string
    twitterUrl: string
    brandColor1: string
    brandColor2: string
}

export default function Page() {
    const account = useSelector(selectAccount)
    const [initialValues, setInitialValues] = useState<BrandSettings>()
    const [updateAccountSettings] = useUpdateAccountSettingsMutation()
    const {medusa} = useMedusa()
    const dispatch = useAppDispatch()
    useEffect(() => {
        if (!account) return
        setInitialValues({
            id: account.id,
            logoImage: account.logoImage,
            fromEmailName: account.fromEmailName,
            replyToEmail: account.replyToEmail,
            facebookUrl: account.facebookUrl,
            instagramUrl: account.instagramUrl,
            twitterUrl: account.twitterUrl,
            brandColor1: account.brandColor1,
            brandColor2: account.brandColor2
        })
    }, [account])

    if (!initialValues) return <div>Loading...</div>
    return <div>
        <MarketingTabs activeId={"settings"}/>
        <PageName title={"Brand Settings"}/>
        <Formik initialValues={ initialValues } onSubmit={ async (values: BrandSettings) => {
            try {
                const result = await uploadImage(medusa, {thumbnail: values.logoImage})
                if (result) {
                    values.logoImage = result
                }
                const account  = await updateAccountSettings(values).unwrap()
                dispatch(setAccount(account))
                toast.success("Settings updated", toastOptions)
            } catch (e: any) {
                toast.warning(e.data.error[0], toastOptions)
            }
        }  }>{props =>
            <Form>
                <div className={"flex flex-col gap-y-6 max-w-md"}>
                    <div className="card card-compact w-96 bg-base-100 shadow-xl">
                        {initialValues.logoImage && <figure><Image width={300} height={150} src={initialValues.logoImage} alt="Test" /></figure>}
                        <div className="card-body">
                            <div className="card-actions justify-center">
                                <FileInput label="Logo" name="logoImage"
                                           className="file-input file-input-bordered w-full max-w-xs"/>
                            </div>
                        </div>
                    </div>
                    <TextInput label={"Default email that customer can reply to (you can change this for each email)"} name={"replyToEmail"}/>
                    <TextInput label={"Default sender name that shows up in Customer Inbox (you can change this for each email)"} name={"fromEmailName"}/>
                    <TextInput label={"Instagram URL"} name={"instagramUrl"}/>
                    <TextInput label={"Facebook URL"} name={"facebookUrl"}/>
                    <TextInput label={"Twitter URL"} name={"twitterUrl"}/>
                    <ColorPicker name={"brandColor1"} label={"Brand Color 1"} />
                    <ColorPicker name={"brandColor2"} label={"Brand Color 2"} />
                    <div>
                        <button className={"btn btn-primary"}>Save Settings</button>
                    </div>
                </div>
            </Form>
        }</Formik>
    </div>
}