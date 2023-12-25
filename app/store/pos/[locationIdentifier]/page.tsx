"use client"
import React, {useEffect, useState} from "react";
import {useRouter} from "next/navigation";
import {useGetPosLocationByLocationIdentifierMutation} from "../../../../store/apiSlice";
import {useAppDispatch} from "../../../../store/store";
import {assignPosLocation} from "../../../../store/pos-slice";
import {CardReader, PosLocation} from "../../../../models/models";


export default function Page({params}: any) {

    const router = useRouter()
    const [message, setMessage] = useState<string>()
    const [getPosLocationByLocationIdentifier] = useGetPosLocationByLocationIdentifierMutation()
    const [showCardReaderPicker, setShowCardReaderPicker] = useState(false)
    const dispatch = useAppDispatch()
    const [posLocation, setPosLocation] = useState<PosLocation>()

    const selectReader = (reader: CardReader) => {
        dispatch(assignPosLocation({location: posLocation, reader}))
    }

    useEffect(() => {
        const load = async () => {
            const posLocation = await getPosLocationByLocationIdentifier(params.locationIdentifier).unwrap()
            if (posLocation.readers.length === 0) {
                setMessage("This location has no readers assigned.")
            } else if (posLocation.readers.length === 1) {
                dispatch(assignPosLocation({location: posLocation, reader: posLocation.readers[0]}))
                setMessage(`POS location set as ${params.locationIdentifier}, redirecting to store...`)
                router.push("/")
            } else {
                setPosLocation(posLocation)
                setShowCardReaderPicker(true)
            }
        }
        load()
    }, [dispatch, getPosLocationByLocationIdentifier, params, router])

    if (!message) return <>Loading...</>
    return <div>
        {message}

        <dialog className={`modal ${showCardReaderPicker ? 'modal-open' : ''}`}>
            <div className="modal-box h-96 w-full flex flex-col gap-y-4 justify-between">
                <div className={"flex flex-col gap-y-4"}>
                    <div className={"flex flex-col gap"}>
                        <div className="font-bold text-2xl">
                            Select Card Reader
                        </div>
                    </div>
                    <div className={"text-center flex flex-col gap-y-4"}>
                        {posLocation?.readers.map( r => <button key={r.id} type={"button"}
                                                                onClick={() => selectReader(r)}
                                                                className={"btn btn-primary btn-lg"}>{r.label}</button>)}
                    </div>
                </div>
            </div>
        </dialog>

    </div>
}
