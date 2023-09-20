import {Form, Formik} from "formik";
import {FileInput} from "./forms/file-input";
import {TextInput} from "./forms/text-input";
import * as React from "react";
import {useRef} from "react";
import Image from "next/image";
import {makeSlugUrl} from "../utils/slug";
import Link from "next/link";
import QrCode from "./qr-code";

export type ParticipantValues = {
    id?: string
    picture: string
    name: string
    profile: string
    instagramProfile: string
    twitterProfile: string
    tiktokProfile: string
    slug: string
    email?: string
}
type ParticipantFormFieldsProps = {
    onSubmit: (a: ParticipantValues) => void
    initialValues: ParticipantValues
    submitButtonText: string
}


export function ParticipantFormFields({onSubmit, initialValues, submitButtonText}: ParticipantFormFieldsProps) {
    const pictureRef = useRef<any>(null)

    return <Formik initialValues={initialValues} onSubmit={onSubmit}>{props =>
        <Form>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-5xl">
                <div className={"grid grid-cols-1 gap-y-6"}>

                    <TextInput label="Name" name="name" type="text"/>
                    {!props.values.id && <TextInput label="Email" name="email" type="text"/>}
                    <div className={"flex gap-x-6 items-end"}>
                        <div>
                            <TextInput label={`Your page: ${makeSlugUrl(props.values.slug)}`} name="slug" type="text"/>
                        </div>
                        <div className={"text-gray-500 text-sm "}>
                            <Link target={"_blank"} className={"underline"} href={`${makeSlugUrl(props.values.slug)}`}>Visit
                                your page</Link> (opens in new window)
                        </div>
                    </div>
                    <TextInput textarea label="Profile" name="profile" type="text"
                               className="textarea textarea-bordered h-36"/>
                    <TextInput label="Instagram Username (without @)" name="instagramProfile" type="text"/>
                    <TextInput label="Twitter Username (without @)" name="twitterProfile" type="text"/>
                    <TextInput label="TikTok Username (without @)" name="tiktokProfile" type="text"/>
                    <button className="btn btn-primary" type="submit">{submitButtonText}</button>
                </div>
                <div>
                    <div className="flex items-center gap-x-6">
                        {props.values.picture &&
                            <Image className={"flex-none"} ref={pictureRef} src={props.values.picture}
                                   alt={props.values.name} width={100} height={100}/>
                        }
                        <FileInput name="picture" label={"Choose your picture"}
                                   className="file-input file-input-bordered w-full max-w-xs"/>

                    </div>
                    <QrCode fileNameWithoutExtension={`${props.values.slug}-qrcode`} data={makeSlugUrl(props.values.slug)}/>
                </div>
            </div>
        </Form>}
    </Formik>
}