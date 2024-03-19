"use client"
import Link from "next/link";
import {PageNameNew} from "../../../../components/page-name-new";
import {useGetFavoritesQuery} from "../../../../store/apiSlice";
import React from "react";
import MiniAdminProductView from "../../../../components/mini-admin-product-view";
import {Message} from "../../../../components/message";

export default function Page() {

    const {data: favorites, refetch: refetchFavorites} = useGetFavoritesQuery()
    if (!favorites) return <div>Loading...</div>
    return <div className={"flex flex-col gap-y-4"}>
        <PageNameNew title={"Welcome to Jump"}/>
        <div className={"max-w-lg"}><Message message={"We are going to be adding marketing, ad management and promotional features later on which comics will immensely benefit from. To take advantage of these features, be sure to invite/add comics for your shows."} title={"Don't forget to add Headliners and Comics to Shows"} type={"success"}/></div>
        <div className={"flex flex-col gap-y-2"}>
            <div className={"font-bold"}>Quick Links:</div>
            <div className={"flex flex-col md:flex-row gap-2 max-w-xs"}>
                <Link className={"btn btn-sm"} href={"/admin/events/upcoming"}>Manage Events</Link>
                <Link className={"btn btn-sm"} href={"/admin/categories"}>Set Custom URL For Your Shows</Link>
                <Link className={"btn btn-sm"} href={"/admin/events/create"}>Create Event</Link>
                <Link className={"btn btn-sm"} href={"/admin/marketing/campaigns"}>Manage Email
                    Campaigns</Link>
                <Link className={"btn btn-sm"} href={"/admin/analytics/orders/find"}>Find Orders</Link>
            </div>
        </div>
        {favorites.products && favorites.products.length !== 0 &&
        <div className={"flex flex-col gap-y-2 max-w-md"}>
            <div className={"font-bold"}>Starred Events:</div>
            {favorites.products.map(p => <MiniAdminProductView key={p.id} onFavoriteChange={() => refetchFavorites()} product={p}/>)}
        </div>
        }
    </div>


}
