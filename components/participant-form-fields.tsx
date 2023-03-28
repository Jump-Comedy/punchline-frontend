import {Form, Formik} from "formik";
import {FileInput} from "./forms/file-input";
import {TextInput} from "./forms/text-input";
import * as React from "react";
import {useRef} from "react";
import Image from "next/image";
import {makeSlugUrl} from "../utils/slug";

export type ParticipantValues = {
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
            {props.values.picture && <div className="mb-6">
                <Image ref={pictureRef} src={props.values.picture} alt={props.values.name} width={50} height={50}/>
            </div>}
            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <FileInput label="Picture" name="picture"
                               className="file-input file-input-bordered w-full max-w-xs"/>
                </div>
            </div>
            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <TextInput label="Name" name="name" type="text" className="input input-bordered w-full max-w-xs"/>
                </div>
            </div>
            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <TextInput label={`Your page: ${makeSlugUrl(props.values.slug)}`} name="slug" type="text" className="input input-bordered w-full max-w-xs"/>
                </div>
            </div>
            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <TextInput textarea label="Profile" name="profile" type="text" className="textarea textarea-bordered h-36"/>
                </div>
            </div>

            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <TextInput label="Instagram Username (without @)" name="instagramProfile" type="text" className="input input-bordered w-full max-w-xs"/>
                </div>
            </div>

            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <TextInput label="Twitter Username (without @)" name="twitterProfile" type="text" className="input input-bordered w-full max-w-xs"/>
                </div>
            </div>

            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <TextInput label="TikTok Username (without @)" name="tiktokProfile" type="text" className="input input-bordered w-full max-w-xs"/>
                </div>
            </div>

            <div className="mb-6">
                <div className="mb-6">
                    <button className="btn btn-active" type="submit">{submitButtonText}</button>
                </div>
            </div>
        </Form>}
    </Formik>
}