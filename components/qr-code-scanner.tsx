import {useEffect, useRef, useState} from "react";
import {Html5QrcodeScanner} from "html5-qrcode";

type QRCodeScannerProps = {
    onSuccess: Function
}
export default function QRCodeScanner({onSuccess}: QRCodeScannerProps) {
    let html5QrcodeScanner: any;
    const [show, setShow] = useState(false)
    const readerRef = useRef(null);

    const showQrCode = () => {
        setShow(true)
        // @ts-ignore
        html5QrcodeScanner = new Html5QrcodeScanner(readerRef.current.id,
            { fps: 10, qrbox: {width: 250, height: 250} }, false);
        html5QrcodeScanner.render(onScanSuccess, onScanFailure);
    }

    const onScanSuccess = (decodedText: any, decodedResult: any) => {
        onSuccess(decodedText, decodedResult)
    }

    const onScanFailure = (error: any) => {
        // do nothing and continue to try to scan
    }

    return <>
        {!show && <button className={"btn btn-primary"} onClick={showQrCode}>Start QR Code Scanner</button>}
        <div className={"w-full max-w-full"} ref={readerRef}  id="reader" style={{width: '600px'}}></div></>
}