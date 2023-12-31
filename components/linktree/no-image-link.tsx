import Link from "next/link";
import React from "react";
import {ContentBlock} from "../../models/models";

export default function NoImageLink({contentBlock}: {contentBlock: ContentBlock}) {
    return <Link className={"btn w-full  bg-gray-300 border-0 font-normal text-xs"} href={contentBlock.url}>{contentBlock.title}</Link>
}
