"use client"
import {useEffect, useState} from "react";
import {useRouter} from "next/navigation";
import {useGetPosLocationByLocationIdentifierMutation} from "../../../../store/apiSlice";
import {useAppDispatch} from "../../../../store/store";
import {assignPosLocation} from "../../../../store/pos-slice";


export default function Page({params}: any) {

    const router = useRouter()
    const [message, setMessage] = useState<string>()
    const [getPosLocationByLocationIdentifier] = useGetPosLocationByLocationIdentifierMutation()
    const dispatch = useAppDispatch()

    useEffect(() => {
        const load = async () => {
            const posLocation = await getPosLocationByLocationIdentifier(params.locationIdentifier).unwrap()
            dispatch(assignPosLocation(posLocation))
            setMessage(`POS location set as ${params.locationIdentifier}, redirecting to store...`)
            router.push("/")
        }
        load()
    }, [])

    if (!message) return <>Loading...</>
    return <div>{message}</div>
}