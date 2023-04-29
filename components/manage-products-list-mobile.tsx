import Image from "next/image";
import Link from "next/link";
import * as React from "react";
import {Product} from "../models/models";

type ManageProductsListMobile = {
    products: Product[] | undefined
    deleteProductHandler: (e: any, productId: string) => void
    cloneProductHandler: (e: any, productId: string) => void
}
export function ManageProductsListMobile({products, deleteProductHandler, cloneProductHandler}: ManageProductsListMobile) {
    return <div className={"grid grid-cols-1 w-full"}>
        {products && products.map( (p) => (
            <div key={p.id} className="grid grid-cols-1 gap-4 p-4 border-b-2">
                <div className={"flex"}>
                    <div className="avatar">
                        <div className="w-20 h-20">
                            {p.thumbnail && <Image src={p.thumbnail} alt={p.title} width={75} height={75}/>}
                        </div>
                    </div>
                    <div className={"text-xl pl-5"}>{p.title}</div>
                </div>
                <div className="grid grid-cols-2">
                    <Link className={"btn m-1"} href={`/admin/events/${p.id}/edit`}>Edit</Link>
                    <div className="dropdown">
                        <label tabIndex={0} className="btn m-1 w-full">More</label>
                        <ul tabIndex={0} className="dropdown-content menu p-2 shadow bg-base-200 rounded-box w-48 gap-1">
                            <li><Link className={"btn text-white"} href={`/admin/events/${p.id}/orders`}>Orders</Link></li>
                            <li><Link className={"btn text-white"} href={`/admin/events/${p.id}/tickets`}>Tickets</Link></li>
                            <li><Link className={"btn text-white"} href={`/admin/events/${p.id}/analytics`}>Analytics</Link></li>
                            <li><Link href={"#"} className={"btn text-white"} onClick={e => cloneProductHandler(e, p.id)}>Clone</Link></li>
                            <li><Link className={"btn text-white"} href={`/admin/events/${p.id}/discounts`}>Promo Codes</Link></li>
                            <li><Link className={"btn text-white"} href={`/admin/email/by-product?productId=${p.id}`}>Send Email</Link></li>
                            <li><Link className={"btn text-white"} href={`/admin/events/${p.id}/scan`}>Scan Tickets</Link></li>
                            <li><Link href={"#"} className={"btn btn-error text-white"} onClick={e => deleteProductHandler(e, p.id)}>Delete</Link></li>
                        </ul>
                    </div>

                </div>
            </div>
        ))}
    </div>
}