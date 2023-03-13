import React, {useEffect} from "react";
import {useGetComicRedirectUrlQuery} from "../store/apiSlice";

export default function Signup() {
    const {data: urlObject, isLoading, isSuccess} = useGetComicRedirectUrlQuery()
    useEffect(() => {
        if (isLoading) {
            return
        }
        if (isSuccess) {
            window.location.href = urlObject.url;
        } else {
            console.log("Issue with comic redirect")
        }
    }, [isLoading, isSuccess])
    return <></>
}
