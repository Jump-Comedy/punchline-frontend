import * as React from "react";
import {Product} from "../models/models";
import {EventTabs} from "./event-tabs";
import Link from "next/link";
import {PageName} from "./page-name";

export default function PromoteEventsHeader({product}: {product: Product}) {
    return <><EventTabs activeId={"promote"} product={product}/>
    <div className="text-sm breadcrumbs">
        <ul>
            <li><Link href={"/admin/events"}>Manage Events</Link></li>
            <li>Promote</li>
        </ul>
    </div>
    <PageName title={"Promote Event"}/></>
}