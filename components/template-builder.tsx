"use client"
import React, {useRef} from "react";
import EmailEditor from "react-email-editor";

type TemplateBuilderProps = {
    onReady: any
}
export default function TemplateBuilder({onReady}: TemplateBuilderProps) {
    const emailEditorRef = useRef(null);

    return             <EmailEditor ref={emailEditorRef} onReady={onReady} />

}
