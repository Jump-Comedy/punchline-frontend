import {ContentBlock} from "../../models/models";
import Image from "next/image"
import Link from "next/link";
export default function HighlightLink({contentBlock}: {contentBlock: ContentBlock}) {
    return <div className="avatar">
        <div className="w-12 rounded-full">
            <Link href={contentBlock.url}><Image alt={contentBlock.title} src={contentBlock.thumbnail} height={100} width={100}/></Link>
        </div>
    </div>
}
