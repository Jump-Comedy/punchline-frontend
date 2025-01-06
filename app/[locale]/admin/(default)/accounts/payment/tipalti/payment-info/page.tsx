"use client";
import { selectAccount } from "@store/account-slice";
import { useSelector } from "react-redux";
import { useGetTipaltiIframeUrlMutation } from "@store/adsSlice";
import React, { useEffect, useState } from "react";
import { PageNameNew } from "@components/page-name-new";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import { useSearchParams } from "next/navigation";

export default function Page() {
  const account = useSelector(selectAccount);
  const [get] = useGetTipaltiIframeUrlMutation();
  const [url, setUrl] = useState<string>();
  const search_params = useSearchParams();
  const payment_destination_id = search_params.get("payment_destination_id");
  useEffect(() => {
    if (!account || !payment_destination_id) return;
    get(payment_destination_id).then((r) => setUrl(r.data));
  }, [account]);

  if (!url) return <></>;
  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink
          href={"/admin/accounts/payment/tipalti/entity-info"}
          text={"Back to Main Jump Payment Page"}
        />
        <BreadcrumbsLastItem text={`Setup Payment Method`} />
      </BreadcrumbsWrapper>
      <PageNameNew title={"Setup Payment Method"} />

      <div className={"h-lvh"}>
        <iframe src={url} style={{ height: "100%", width: "100%" }}></iframe>
      </div>
    </>
  );
}
