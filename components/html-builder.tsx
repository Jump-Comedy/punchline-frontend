"use client"
import React, {useRef, useState} from "react";
import EmailEditor from "react-email-editor";
import ImageUploader from "./image-uploader";

type HtmlBuilderProps = {
    onReady: (editor: any) => void
}
export default function HtmlBuilder({onReady}: HtmlBuilderProps) {
    const onSelectHandler = (done: any, url: string) => {
        return done({url})
    }
    const selectImage = (data: any, done: any) => {
        setImageSelectedDone(() => done)
        setShowImageUploader(true)
    }
    const [showImageUploader, setShowImageUploader] = useState(false)
    const [imageSelectedDone, setImageSelectedDone] = useState(() => onSelectHandler)

    const emailEditorRef = useRef(null);

    const internalOnReady = () => {
        // @ts-ignore
        emailEditorRef?.current?.editor.registerCallback('selectImage', selectImage);
        onReady(emailEditorRef?.current)
    }

    return <><EmailEditor ref={emailEditorRef} onReady={internalOnReady} />

        { showImageUploader && <dialog id="my_modal_1" className={`modal ${showImageUploader ? 'modal-open' : ''}`}>
            <div className="modal-box">
                <h3 className="font-bold text-lg mb-2">Upload Image!</h3>
                <ImageUploader onSelect={imageSelectedDone} onClose={() => setShowImageUploader(false)}/>
                <div className="modal-action">
                    {/* if there is a button in form, it will close the modal */}
                    <button className="btn" onClick={() => setShowImageUploader(false)}>Close</button>
                </div>
            </div>
        </dialog>}

    </>

}