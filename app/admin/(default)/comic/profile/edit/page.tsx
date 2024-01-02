"use client"
import {useParticipant} from "../../../../../../hooks/participant";
import {
    useAddParticipantContentBlockMutation,
    useDeleteParticipantContentBlockMutation, useReorderParticipantContentBlockMutation,
    useToggleContentBlockMutation,
    useUpdateContentBlockMutation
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
import UpdateParticipantSlug from "../../../../../../components/linktree/update-participant-slug";
import UpdateParticipantProfilePicture from "../../../../../../components/linktree/update-participant-profile-picture";
import {makeSlugUrl} from "../../../../../../utils/slug";
import QrCode from "../../../../../../components/qr-code";
import Link from "next/link";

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
    const [reorderParticipantContentBlock] = useReorderParticipantContentBlockMutation()

    const [addHeadingBlock, setAddHeadingBlock] = useState(false)
    const [addLinkBlock, setAddLinkBlock] = useState(false)

    const onMove = useToastErrorHandler(async (participantContentBlockId: string, direction: "up" | "down") => {
        await reorderParticipantContentBlock({participantContentBlockId, direction}).unwrap()
        refetch()
    })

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


    if (!participant || !participantContentBlocks) return <div>Loading...</div>
    return <>
        <PageNameNew title={"Manage Profile"}/>



        <div className={"flex w-full place-content-between gap-4"}>
            <div className={"flex flex-col gap-4 w-full max-w-xl"}>


                <UpdateParticipantProfilePicture participant={participant} onSuccess={() => participantRefetch()}/>

                <div className={"flex gap-x-2 place-content-start   "}>





                    <button className={"btn btn-primary"} onClick={() => setAddLinkBlock(true)}>+ Add Link</button>
                    <button onClick={() => setAddHeadingBlock(true)} className={"btn"}>Add Header</button>
                </div>

                {addHeadingBlock && <div>add heading later</div>}
                {addLinkBlock && <AddLink openByDefault={true} onDelete={() => {
                    setAddLinkBlock(false)
                }} initialValues={ {enabled: true} } onSave={onAdd}/>}


                {participantContentBlocks.map( (pcb, idx) => <div key={pcb.id}>
                    <AddLink onToggle={() => onToggle(pcb.contentBlock.id)} onDelete={() => onDelete(pcb.id)}
                             onMoveUp={idx !== 0 ? () => onMove(pcb.id, "up") : undefined}
                             onMoveDown={idx !== participantContentBlocks.length - 1 ? () => onMove(pcb.id, "down") : undefined}
                             initialValues={ { ...pcb.contentBlock, contentBlockId: pcb.contentBlock.id, participantId: participant.id } }
                             onSave={onUpdate} />
                </div>)}
            </div>


            <div className={"flex flex-col gap-y-2 items-center"}>
                <div className={"flex gap-x-1"}>
                    <QrCode downloadLinkText={"Download QR Code"} showLinkOnly={true} fileNameWithoutExtension={`profile-qrcode`} data={makeSlugUrl(participant.slug)}/>
                    <div>
                        <Link target={"_blank"} className={"btn btn-sm"} href={makeSlugUrl(participant.slug)}>Visit Profile</Link>
                    </div>
                </div>
                <UpdateParticipantSlug participant={participant} onSuccess={() => participantRefetch()}/>

                <div className="mockup-phone">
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
                                 <div className={"flex flex-col items-center w-full"}>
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
