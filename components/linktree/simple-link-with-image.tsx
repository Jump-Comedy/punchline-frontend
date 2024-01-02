import Image from "next/image";
import Link from "next/link";
import React from "react";
import {ContentBlock} from "../../models/models";

export default function SmallLinkWithImage({contentBlock}: {contentBlock: ContentBlock}) {
    return <Link className={"w-full"} href={contentBlock.url}>
        <div className={"flex join items-center bg-gray-300"}>
            <div className="avatar">
                <div className="w-16 rounded">
                    <Image src={contentBlock.thumbnail} alt={"Thumb"} width={100} height={100}/>
                </div>
            </div>
            <div className={"text-xs p-2 rounded-tr rounded-br grow"}>{contentBlock.title}</div>
        </div>
    </Link>
}
