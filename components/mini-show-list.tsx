import {Product} from "../models/models";
import Image from "next/image";
import * as React from "react";
import {consolidatedShowtimes} from "../utils/event-display-helpers";
import {get} from "../utils/fetch";
import Link from "next/link";

type MiniEventListProps = {
    slug: string
}
export default async function MiniEventList({slug}: MiniEventListProps) {
    const products = await getData(slug)
    return <div className={"flex flex-col gap-y-6 w-full "}>
        {products.map(p => (<div key={p.id} className={"flex items-center border-2 rounded border-gray-300 p-2"}>
                    <div className="avatar flex">
                        <div className="w-24 rounded">
                            <Link href={`/e/${p.handle}`}>{p.thumbnail && <Image alt={p.title} src={p.thumbnail} height={150} width={150} />}</Link>
                        </div>
                    </div>
                    <div className={"flex flex-col p-2"}>
                        <div className={"font-bold"}>
                            <Link href={`/e/${p.handle}`}>
                                {p.title}
                            </Link>
                        </div>
                        <div>
                            {consolidatedShowtimes(p)}
                        </div>
                    </div>
                </div>
            ))}
    </div>

}

async function getData(slug: string): Promise<Product[]> {
    return (await get(`/store/products/slug/${slug}`)).items
}
