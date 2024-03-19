"use client"
import {PageNameNew} from "../../../../../../components/page-name-new";
import {useSelector} from "react-redux";
import {addAdPlatformsAndName, selectAdPlatformsAndName} from "../../../../../../store/ad-campaign-slice";
import {FaAnglesLeft} from "react-icons/fa6";
import React from "react";
import {useRouter} from "next/navigation";

export default function Page() {
    const adPlatformsAndName = useSelector(selectAdPlatformsAndName)
    const router = useRouter()
    if (!addAdPlatformsAndName) return <div>Loading...</div>
    return <div>
        <PageNameNew title={"Select Campaign Objectives"}/>
        <div className={"flex justify-end w-full"}>
            <button className={"btn btn-primary"} onClick={() => {
                router.push("/admin/ad-campaigns/create/select-ad-platforms")
            }}>
                <FaAnglesLeft /> Back
            </button>
        </div>
    </div>
}
