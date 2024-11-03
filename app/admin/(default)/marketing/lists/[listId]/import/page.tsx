"use client";
import * as React from "react";
import { PageName } from "@components/page-name";
import { MarketingTabs } from "@components/mailing-list-tabs";

export default function Page({ params }: any) {
  const url = `${process.env.NEXT_PUBLIC_ADS_SERVICE_BASE_URL}/live/mailing-lists/${params.listId}/import-subscribers`;
  return (
    <div>
      <MarketingTabs activeId={"lists"} />
      <PageName title={`Import Subscribers`} />
      <p className={"mb-4"}>
        Please select a file to upload. The file must be comma-delimited and
        must have an &apos;email&apos; and &apos;name&apos; header in the first
        row. Here is an example:
      </p>
      <pre className={"whitespace-pre-line bg-gray-100 p-4 max-w-fit"}>
        name,email
        <br />
        ahmed reza,ahmed.reza@example.com
        <br />
        shelly smith,shelly.smith@example.com
      </pre>
      <iframe key={"upload"} src={url} width={"100%"} height={"500"}></iframe>
    </div>
  );
}
