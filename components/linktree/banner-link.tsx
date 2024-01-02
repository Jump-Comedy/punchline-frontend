import Image from "next/image";
import Link from "next/link";
import React from "react";
import {ContentBlock} from "../../models/models";

export default function BannerLink({contentBlock}: {contentBlock: ContentBlock}) {
    return <div className="card w-fit bg-base-100 shadow-xl image-full items-end rounded-xl w-full">
        <Link href={contentBlock.url}>
            <figure>
                <Image className={"w-48"} src={contentBlock.thumbnail} alt={"Thumb"} width={300} height={300}/>
            </figure>
            <div className="p-4 bg-gray-200 opacity-80 ">
                <p className={"opacity-100 text-black font-bold"}>{contentBlock.title}</p>
            </div>
        </Link>
    </div>
}
