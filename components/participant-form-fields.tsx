import {Form, Formik} from "formik";
import {FileInput} from "./forms/file-input";
import {TextInput} from "./forms/text-input";
import * as React from "react";
import {useRef} from "react";
import Image from "next/image";
import {makeSlugUrl} from "../utils/slug";
import Link from "next/link";

export type ParticipantValues = {
    id: string
    picture: string
    name: string
    profile: string
    instagramProfile: string
    twitterProfile: string
    tiktokProfile: string
    slug: string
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
            <div className="grid grid-cols-1 gap-x-6 gap-y-4 max-w-xl">
            <div className="flex gap-x-6">
                {props.values.picture &&
                    <Image ref={pictureRef} src={props.values.picture} alt={props.values.name} width={100} height={100}/>
                }
                <FileInput name="picture"
                           className="file-input file-input-bordered w-full max-w-xs"/>

            </div>

                    <TextInput label="Name" name="name" type="text" className="input input-bordered w-full max-w-xs"/>
                    <div className={"flex gap-x-6 items-end"}>
                        <div>
                            <TextInput label={`Your page: ${makeSlugUrl(props.values.slug)}`} name="slug" type="text" className="input input-bordered w-full max-w-xs"/>
                        </div>
                        <div className={"text-gray-500 text-sm "}>
                            <Link target={"_blank"} className={"underline"} href={`${makeSlugUrl(props.values.slug)}`}>Visit your page</Link> (opens in new window)
                        </div>
                    </div>
                    <TextInput textarea label="Profile" name="profile" type="text" className="textarea textarea-bordered h-36"/>
                    <TextInput label="Instagram Username (without @)" name="instagramProfile" type="text" className="input input-bordered w-full max-w-xs"/>
                    <TextInput label="Twitter Username (without @)" name="twitterProfile" type="text" className="input input-bordered w-full max-w-xs"/>
                    <TextInput label="TikTok Username (without @)" name="tiktokProfile" type="text" className="input input-bordered w-full max-w-xs"/>
                    <button className="btn btn-active" type="submit">{submitButtonText}</button>
            </div>
            </Form>}
    </Formik>
}