import ItemContainer from "./item-container";
import {ParticipantContentBlockValues} from "../../app/admin/(default)/comic/profile/edit/page";
import {useGetOpenGraphInfoMutation} from "../../store/apiSlice";
import React, {useCallback, useEffect, useState} from "react";
import {string} from "yup";
import Image from "next/image";
import {Form, Formik, FormikProps} from "formik";
import {TextInput} from "../forms/text-input";
import {FileInput} from "../forms/file-input";
import {FaImage, FaUpload} from "react-icons/fa";
import { useMedusa } from "../../hooks/medusa";
import {uploadImage} from "../../utils/validate-image";
import {RadioInput} from "../forms/radio-input";
import {ContentBlockDisplayFormat} from "../../models/models";

export default function AddLink({onToggle, onSave, onDelete, initialValues}: {
    initialValues: ParticipantContentBlockValues,
    onSave: (values: ParticipantContentBlockValues) => void,
    onDelete: () => void,
    onToggle?: () => void
    }
) {
    const {medusa} = useMedusa()
    const [linkInfoFetched, setLinkInfoFetched] = useState(false)
    const [getOpenGraphInfo] = useGetOpenGraphInfoMutation()
    const [activeTab, setActiveTab] = useState("")
    const [loading, setLoading] = useState(false)
    const handleAddUrl =  useCallback(async (props: FormikProps<any>) => {
        setLoading(true)
        const url = props.values.url
        const schema = string().url().required()
        try {
            schema.validateSync(url)
        } catch (e: any) {
            setActiveTab("image")
            setLinkInfoFetched(true)
            setLoading(false)
            return
        }
        try {
            const result = await getOpenGraphInfo(url).unwrap()
            if (result.ogImage && result.ogImage.length) {
                setActiveTab("layout")
                props.setFieldValue("thumbnail", result.ogImage[0].url)
                props.setFieldValue("displayFormat", ContentBlockDisplayFormat.SMALL)
                props.values.thumbnail = result.ogImage[0].url
                props.values.displayFormat = "small"
            }
            if (result.ogTitle) {
                props.setFieldValue("title", result.ogTitle)
                props.values.title = result.ogTitle
            }
            await props.submitForm()

        } catch (e: any) {
            console.log("error is ", e)
        }
        setLinkInfoFetched(true)
        setLoading(false)
    }, [])

    useEffect(() => {
        if (initialValues.title) {
            setLinkInfoFetched(true)
        }
        if (initialValues.thumbnail) {
            setActiveTab("layout")
        }
    }, [initialValues.title, initialValues.thumbnail]);


    return <Formik enableReinitialize={true} initialValues={ initialValues } onSubmit={ async (values: ParticipantContentBlockValues) => {
        try {
            await onSave(values)
        } catch (e: any) {
            console.log("e in add link ", e)
        }
    }}>{props =><Form>

    <ItemContainer formProps={props} onDelete={onDelete} onToggle={onToggle}>
        {loading && <>
            <span className="text-black loading loading-bars loading-lg"></span>
        </>}
        {!loading && <>
        { (props.values.title || linkInfoFetched) &&
            <TextInput label={"Link Text"} name={"title"} /> }
            <div className={"flex gap-x-2 items-end w-full"}>
                <div className={"grow"}><TextInput additionalClassNames={"text-xs"} label={"Link URL"} name={"url"}/></div>
                { !linkInfoFetched && <div><button type={"button"} onClick={(e: any) => handleAddUrl(props)} className={"btn btn-md"}>Add</button></div>}
            </div>


        {(props.values.title || linkInfoFetched) &&
            <div className={"flex flex-col"}>
                <div role="tablist" className="tabs tabs-lifted">
                    <a onClick={() => setActiveTab("image")} role="tab" className={`tab ${activeTab === "image" ? "tab-active" : ""}`}>Image</a>
                    <a onClick={() => setActiveTab("layout")} role="tab" className={`tab ${activeTab === "layout" ? "tab-active" : ""}`}>Layout</a>
                </div>

                {activeTab === "image" && <div className={"flex items-center gap-x-4 pt-10"}>
                    <div>{(props.values.thumbnail && ((typeof props.values.thumbnail) === 'string')) ? <Image src={props.values.thumbnail} alt={"Image URL"} width={300} height={300}/> : <FaImage className={"text-7xl"}/>}</div>
                    <div>
                        <label className={"hover:cursor-pointer flex gap-x-2 bg-gray-300 rounded p-2"} htmlFor={"fff"}>
                            <div><FaUpload className={"text-2xl"} /></div>
                            <div>{props.values.thumbnail ? 'Change Image' : 'Add Image'}</div>
                        </label>
                        <FileInput id={"fff"} name="thumbnail"
                                onPostChange={ async (file: any) => {
                                    const thumbnail = await uploadImage(medusa, {thumbnail: file})
                                    props.setFieldValue("thumbnail", thumbnail)
                                }}
                                       className="hidden file-input file-input-sm  file-input-bordered"/>
                    </div>
                </div>}
                {activeTab === "layout" && <div className={"pt-10"}>
                    <div className={"grid grid-cols-2 items-center"}>
                        <div className={"h-16"}>
                            <RadioInput label={"Side by Side"} name={"displayFormat"} value={ContentBlockDisplayFormat.SMALL} checked={props.values.displayFormat === ContentBlockDisplayFormat.SMALL}/>
                        </div>
                        <div className={"h-16"}>
                            <Image height={150} width={150} alt="Sample" src={"https://assets.production.linktr.ee/ui-link-editor/latest/images/visual-link-preview-classic-stack.webp"}/>
                        </div>
                        <div className={"h-16"}>
                            <RadioInput label={"Banner"} name={"displayFormat"} value={ContentBlockDisplayFormat.BANNER} checked={props.values.displayFormat === ContentBlockDisplayFormat.BANNER}/>
                        </div>
                        <div className={"h-16"}>
                            <Image height={50} width={100} src={"https://assets.production.linktr.ee/ui-link-editor/latest/images/visual-link-preview-classic-featured.webp"} alt={"Sample"}/>
                        </div>
                        <div className={"h-16"}>
                            <RadioInput label={"Highlight at Top"} name={"displayFormat"} value={ContentBlockDisplayFormat.HIGHLIGHT} checked={props.values.displayFormat === ContentBlockDisplayFormat.HIGHLIGHT}/>
                        </div>
                        <div className={"h-16"}>
                            <Image height={50} width={50} src={"https://i.imgur.com/M14JfE5.png"} alt={"Sample"}/>
                        </div>
                        <div className={"h-16"}>
                            <RadioInput label={"No Image"} name={"displayFormat"} value={ContentBlockDisplayFormat.NO_IMAGE}  checked={props.values.displayFormat === ContentBlockDisplayFormat.NO_IMAGE}/>
                        </div>
                        <div></div>
                    </div>

                </div>}
        </div>}
        </>}
    </ItemContainer>
    </Form>}</Formik>
}
