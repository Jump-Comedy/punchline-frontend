import Link from "next/link";
import {PageNameNew} from "../../../components/page-name-new";

export default function Page() {
    return <>
        <PageNameNew title={"Welcome to Jump"}/>
        <div className={"flex flex-col gap-y-2"}>
            <div className={"font-bold"}>Quick Links:</div>
            <div className={"flex flex-col gap-2 max-w-xs"}>
                <Link className={"btn"} href={"/admin/events/upcoming"}>Manage Events</Link>
                <Link className={"btn"} href={"/admin/events/create"}>Create Event</Link>
                <Link className={"btn"} href={"/admin/marketing/campaigns"}>Manage Email
                    Campaigns</Link>
                <Link className={"btn"} href={"/admin/analytics/orders/find"}>Find Orders</Link>
                <Link className={"btn"} href={"/admin/comic/profile"}>
                    Manage My Comic Profile
                </Link>
            </div>
        </div>
    </>


}
