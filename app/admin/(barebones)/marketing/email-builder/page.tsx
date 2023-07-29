"use client"
import React, { useRef } from 'react';
import { render } from 'react-dom';

import EmailEditor, {HtmlExport} from 'react-email-editor';

export default function Page() {
    const emailEditorRef = useRef(null);

    const exportHtml = () => {
        // @ts-ignore
        emailEditorRef?.current?.editor.exportHtml((data: HtmlExport) => {
            const { design, html } = data;
        });
    };

    const onReady = () => {
        // editor is ready
        // you can load your template here;
        // const templateJson = {};
        // emailEditorRef.current.editor.loadDesign(templateJson);
    };

    return (
        <div>
            <div>
                <button onClick={exportHtml}>Export HTML</button>
            </div>

            <EmailEditor ref={emailEditorRef} onReady={onReady} />
        </div>
    );
};

