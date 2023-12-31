import {useGetContentBlockMutation, useUpdateContentBlockMutation} from "../store/apiSlice";
import ContentBlockFormFields, {ContentBlockValues} from "./content-block-form-fields";
import {toast} from "react-toastify";
import {toastOptions} from "../utils/toast-options";
import {ContentBlock, FormModes} from "../models/models";
import {HasThumbnail, uploadImage} from "../utils/validate-image";
import {useMedusa} from "../hooks/medusa";
import {useEffect, useState} from "react";

type EditContentBlockProps = {
    onClose: () => void
    onComplete: () => void
    id: string
}

export default function EditContentBlock(props: EditContentBlockProps) {
    const {medusa} = useMedusa()
    const [updateContentBlock] = useUpdateContentBlockMutation()
    const [getContentBlock] = useGetContentBlockMutation()
    const [contentBlock, setContentBlock] = useState<ContentBlock>()

    useEffect(() => {
        const load = async () => {
            try {
                setContentBlock(await getContentBlock(props.id).unwrap())
            } catch (e: any) {
                props.onClose()
                toast.warning(e.data.error[0], toastOptions)
            }
        }
        load();
    }, [props, getContentBlock])

    const updateHandler = async (values: ContentBlockValues) => {
        try {
            await uploadImage(medusa, values as HasThumbnail)
            await updateContentBlock(values)
            toast.success("Content block updated", toastOptions)
            props.onComplete()
        } catch (e: any) {
            toast.warning(e.data.error[0], toastOptions)
        }
    }

    if (!contentBlock) return <></>
    return <dialog className="modal modal-open">
        <div className="modal-box">
            <h3 className="font-bold text-lg">Update Card</h3>
            <ContentBlockFormFields onSubmit={updateHandler} onClose={props.onClose}
                                    initialValues={ {
                                        id: contentBlock.id,
                                        thumbnail: contentBlock.thumbnail,
                                        text: contentBlock.text,
                                        title: contentBlock.title}
                                    }
                                    submitButtonText={"Update"} mode={FormModes.UPDATE}/>
        </div>
    </dialog>

}
