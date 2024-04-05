import * as React from "react";
import { Product } from "../models/models";
import { EventTabs } from "./event-tabs";
import Link from "next/link";
import { PageNameNew } from "./page-name-new";

export default function PromoteEventsHeader({ product }: { product: Product }) {
  return (
    <>
      <div className="text-sm breadcrumbs">
        <ul>
          <li>
            <Link href={"/admin/events"}>Manage Events</Link>
          </li>
          <li>Promote</li>
        </ul>
      </div>
      <PageNameNew title={"Promote Event"}>
        <EventTabs activeId={"promote"} product={product} />
      </PageNameNew>
    </>
  );
}
