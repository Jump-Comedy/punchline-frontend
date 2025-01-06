"use client";
import React from "react";
import { PageNameNew } from "@components/page-name-new";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import { useSearchParams } from "next/navigation";
import useTipaltiIframeUrl from "@hooks/tipalti-iframe-url";

export default function Page() {
  const search_params = useSearchParams();
  const { url } = useTipaltiIframeUrl({
    payment_destination_id: search_params.get(
      "payment_destination_id",
    ) as string,
    page: "PaymentsHistory",
  });

  if (!url) return <></>;
  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink
          href={"/admin/accounts/payment/tipalti/entity-info"}
          text={"Back to Main Jump Payment Page"}
        />
        <BreadcrumbsLastItem text={`Payment History`} />
      </BreadcrumbsWrapper>
      <PageNameNew title={"Payment History"} />

      <div className={"h-lvh"}>
        <iframe src={url} style={{ height: "100%", width: "100%" }}></iframe>
      </div>
    </>
  );
}
