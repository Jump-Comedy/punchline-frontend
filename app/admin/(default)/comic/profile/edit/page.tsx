"use client"
import {useParticipant} from "../../../../../../hooks/participant";
import {
    useAddParticipantContentBlockMutation,
    useDeleteParticipantContentBlockMutation,
    useToggleContentBlockMutation,
    useUpdateContentBlockMutation,
    useUpdateParticipantProfilePictureMutation
} from "../../../../../../store/apiSlice";
import {useParticipantContentBlocks} from "../../../../../../hooks/participant-content-blocks";
import {ToastContainer} from "react-toastify";
import {useToastErrorHandler} from "../../../../../../hooks/toast-error-handler";
import React, {useState} from "react";
import AddLink from "../../../../../../components/linktree/add-link";
import Bio from "../../../../../../components/linktree/bio";
import NoImageLink from "../../../../../../components/linktree/no-image-link";
import SmallLinkWithImage from "../../../../../../components/linktree/simple-link-with-image";
import BannerLink from "../../../../../../components/linktree/banner-link";
import {ContentBlock, ContentBlockDisplayFormat, ParticipantContentBlock} from "../../../../../../models/models";
import HighlightLink from "../../../../../../components/linktree/highlight-link";
import Tip from "../../../../../../components/tip";
import {PageNameNew} from "../../../../../../components/page-name-new";
import {Form, Formik} from "formik";
import SingleImageUploadAndDisplay from "../../../../../../components/linktree/single-image-upload-and-display";
import {TextInput} from "../../../../../../components/forms/text-input";
import Link from "next/link";
import {makeSlugUrl} from "../../../../../../utils/slug";
import {FaLink} from "react-icons/fa";

export type ParticipantContentBlockValues = {
    contentBlockId?: string
    participantId?: string
    title?: string
    text?: string
    url?: string
    thumbnail?: string
    enabled?: boolean
    displayFormat?: string


}

function isNoImage(contentBlock: ContentBlock) {
    return contentBlock.title && contentBlock.url && contentBlock.displayFormat === ContentBlockDisplayFormat.NO_IMAGE;
}

function isSmallImage(contentBlock: ContentBlock) {
    return contentBlock.title && contentBlock.url && contentBlock.thumbnail && contentBlock.displayFormat === ContentBlockDisplayFormat.SMALL;
}

function isBannerImage(contentBlock: ContentBlock) {
    return contentBlock.title && contentBlock.url && contentBlock.thumbnail && contentBlock.displayFormat === ContentBlockDisplayFormat.BANNER;
}

function highlights(participantContentBlocks: ParticipantContentBlock[]) {
    return participantContentBlocks.filter(pcb => pcb.contentBlock.enabled && pcb.contentBlock.displayFormat === ContentBlockDisplayFormat.HIGHLIGHT);
}

export default function Page() {
    const {participant, refetch: participantRefetch} = useParticipant()
    const {participantContentBlocks, refetch} = useParticipantContentBlocks()
    const [addParticipantContentBlock] = useAddParticipantContentBlockMutation()
    const [updateContentBlock] = useUpdateContentBlockMutation()
    const [deleteParticipantContentBlock] = useDeleteParticipantContentBlockMutation()
    const [toggleContentBlock] = useToggleContentBlockMutation()
    const [updateParticipantProfilePicture] = useUpdateParticipantProfilePictureMutation()
    const [addHeadingBlock, setAddHeadingBlock] = useState(false)
    const [addLinkBlock, setAddLinkBlock] = useState(false)

    const onDelete = useToastErrorHandler(async (participantContentBlockId: string) => {
        await deleteParticipantContentBlock(participantContentBlockId).unwrap()
        refetch()
    }, "Successfully deleted")

    const onToggle = useToastErrorHandler(async (participantContentBlockId: string) => {
        console.log("here")
        await toggleContentBlock(participantContentBlockId).unwrap()
        refetch()
    }, "Successfully updated")

    const onUpdate = useToastErrorHandler(async (values: ParticipantContentBlockValues) => {
        await updateContentBlock({
            ...values,
            id: values.contentBlockId
        }).unwrap()
        refetch()
    }, "Successfully updated")

    const onAdd = useToastErrorHandler(async (values: ParticipantContentBlockValues) => {
        await addParticipantContentBlock({
            ...values,
            participantId: participant?.id,
        }).unwrap()
        refetch()
        setAddHeadingBlock(false)
        setAddLinkBlock(false)
    }, "Successfully added")

    const updateProfilePictureHandler = useToastErrorHandler(async (participantId: string, thumbnail: string) => {
        await updateParticipantProfilePicture({participantId, thumbnail}).unwrap()
    }, "Profile picture updated")

    if (!participant || !participantContentBlocks) return <div>Loading...</div>
    return <>
        <PageNameNew title={"Manage Profile"}/>



        <div className={"flex w-full place-content-between gap-4"}>
            <div className={"flex flex-col gap-4 w-full max-w-xl"}>



                <div className={"text-2xl font-bold text-gray-500 my-6"}>Profile Image</div>
                <Formik initialValues={ {thumbnail: participant.picture} } onSubmit={() => undefined}>{props => <Form>
                    <SingleImageUploadAndDisplay onSuccessfulUpload={async (t: string) => {
                        await updateProfilePictureHandler(participant.id, t)
                        participantRefetch()
                    }} display={"circle"} formProps={props}/>
                </Form>}
                </Formik>

                <div className={"text-2xl font-bold text-gray-500 my-6"}>Profile URL</div>

                <Formik initialValues={ {slug: participant.slug} } onSubmit={ (values: any) => {
                    console.log("values are ", values)
                } }>
                    {props => <Form>
                        <div className={"flex flex-col"}>
                            <div className={"join py-2 flex items-center"}>
                                <div className={"join-item bg-gray-100 p-2"}>
                                    https://www.jumpcomedy.com/
                                </div>
                                <TextInput additionalClassNames={"join-item"} name="slug" type="text"/>
                                <Link target={"_blank"} className={"p-2 underline"} href={`${makeSlugUrl(participant.slug)}`}><FaLink/></Link>
                            </div>
                        </div>
                    </Form>}
                </Formik>



                <div className={"text-2xl font-bold text-gray-500 my-6"}>Links</div>


                <div className={"flex gap-x-2 place-content-start   "}>





                    <button className={"btn btn-primary"} onClick={() => setAddLinkBlock(true)}>+ Add Link</button>
                    <button onClick={() => setAddHeadingBlock(true)} className={"btn"}>Add Header</button>
                </div>

                {addHeadingBlock && <div>add heading later</div>}
                {addLinkBlock && <AddLink onDelete={() => {
                    setAddLinkBlock(false)
                }} initialValues={ {enabled: true} } onSave={onAdd}/>}


                {participantContentBlocks.map(pcb => <div key={pcb.id}>
                    <AddLink onToggle={() => onToggle(pcb.contentBlock.id)} onDelete={() => onDelete(pcb.id)}

                             initialValues={ { ...pcb.contentBlock, contentBlockId: pcb.contentBlock.id, participantId: participant.id } }
                             onSave={onUpdate} />
                </div>)}
            </div>


            <div>
                <div className="mockup-phone hidden lg:block">
                    <div className="camera"></div>
                    <div className="display">
                        <div className="artboard artboard-demo phone-2 place-content-start pt-6">
                            <div className={"flex flex-col gap-y-4 items-center p-4"}>
                                <Bio participant={participant}/>
                                {highlights(participantContentBlocks).length !== 0 && <div className={"flex gap-x-2 flex-wrap"}>
                                {highlights(participantContentBlocks).map(pcb => <div key={`mockup-${pcb.id}`}>
                                    <HighlightLink contentBlock={pcb.contentBlock}/>
                                </div>)}
                                </div>}

                                <Tip participant={participant} />

                            {participantContentBlocks.filter(pcb => pcb.contentBlock.enabled && pcb.contentBlock.displayFormat !== ContentBlockDisplayFormat.HIGHLIGHT).map(pcb => <div className={"w-full"} key={`mockup-${pcb.id}`}>
                                 <div>
                                    {isNoImage(pcb.contentBlock) && <NoImageLink contentBlock={pcb.contentBlock}/> }
                                    {isSmallImage(pcb.contentBlock) && <SmallLinkWithImage contentBlock={pcb.contentBlock}/>}
                                    {isBannerImage(pcb.contentBlock) && <BannerLink contentBlock={pcb.contentBlock}/> }
                                </div>

                            </div>)}
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>

        <ToastContainer/>

    </>
}
