import * as React from "react";
import {useEffect, useRef} from "react";
import LinkButton from "./forms/link-button";

const QRCode = require('qrcode')

export default function QrCode({data, fileNameWithoutExtension, showLinkOnly, downloadLinkText}: {data: string, fileNameWithoutExtension: string, showLinkOnly?: boolean, downloadLinkText?: string}) {
    const qrcodeRef = useRef<any>(null)
    const downloadLinkRef = useRef<any>(null)

    useEffect(() => {
        if (!qrcodeRef) return
        QRCode.toCanvas(qrcodeRef.current, data, {width: 400}, function (error: any) {
            if (error) console.error(error)
        })
    }, [data, fileNameWithoutExtension])

    const download = (e: any) => {
        e.preventDefault()
        const link = downloadLinkRef.current;
        link.setAttribute('download', `${fileNameWithoutExtension}.png`);
        link.setAttribute('href', qrcodeRef.current.toDataURL("image/png").replace("image/png", "image/octet-stream"));
        link.click();
    }

    return <div className={"grid grid-cols-1 content-center"}>
        <div className={"text-center m-auto"}><canvas ref={qrcodeRef} width={400} height={400} className={`${showLinkOnly ? 'hidden' : ''}`}/></div>
        <div className={"text-gray-500 m-auto"}><button className={"btn btn-sm"} onClick={download}>{downloadLinkText ? downloadLinkText : 'Download QR Code for Your Page'}</button>        <a ref={downloadLinkRef}></a>
        </div>

    </div>
}
