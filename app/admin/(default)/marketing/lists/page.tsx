"use client";
import { PageName } from "@components/page-name";
import { MarketingTabs } from "@components/mailing-list-tabs";
import * as React from "react";
import { useRef } from "react";
import Link from "next/link";
import { useErrorHandler } from "@hooks/error-handler";
import downloadFile from "@utils/download-file";
import SubscriberCharts from "@components/subscriber-charts";
import UnsubscribeStats from "@components/unsubscribe-stats";
import BasicStat from "@components/basic-stat";
import { useDocumentTitle } from "usehooks-ts";
import CopyUrl from "@components/copy-url";
import { useLazyDownloadSubscribersByMailingListIdQuery } from "@store/adsSlice";
import useMailingList from "@hooks/mailing-list";

const listUrl = (slug: string) => {
  return `${window.location.protocol}//${window.location.hostname}/join/${slug}`;
};
export default function Page() {
  useDocumentTitle("Mailing List");
  const { mailing_list } = useMailingList();
  const [downloadSubscribersByMailingListId] =
    useLazyDownloadSubscribersByMailingListIdQuery();

  const downloadLinkRef = useRef<any>(null);

  const downloadCsv = useErrorHandler(
    async (mailingListId: string) => {
      const blobUrl =
        await downloadSubscribersByMailingListId(mailingListId).unwrap();
      await downloadFile(
        blobUrl,
        `subscribers-${mailingListId}.csv`,
        downloadLinkRef,
      );
    },
    { successMessage: "CSV downloaded" },
  );

  if (!mailing_list) return <div>Loading...</div>;
  return (
    <>
      <MarketingTabs activeId={"lists"} />
      <PageName title={"Mailing List"} />
      <div className={"flex flex-col gap-y-4"}>
        <div className={"flex flex-col md:flex-row gap-6 items-center"}>
          <div className={"w-64"}>
            <BasicStat
              headline={"Total Subscribers"}
              metric={mailing_list.subscriberCount}
              detail={"All subscribers ever"}
            />
          </div>
          <div
            className={"flex flex-col bg-gray-200 p-4 rounded-xl gap-y-2 w-fit"}
          >
            <div className={"font-bold"}>Unsubscribe Stats</div>
            <UnsubscribeStats mailingListId={mailing_list.id} />
          </div>
          <div className={"flex flex-col p-4 gap-y-2 w-64"}>
            <Link
              className={"btn btn-accent btn-sm"}
              href={`/admin/marketing/lists/${mailing_list.id}/subscribers`}
            >
              View Subscribers
            </Link>
            <Link
              className={"btn btn-accent btn-sm"}
              href={`/admin/marketing/lists/${mailing_list.id}/import`}
            >
              Import Subscribers
            </Link>
            <Link
              className={"btn btn-accent btn-sm"}
              href={"#"}
              onClick={() => {
                downloadCsv(mailing_list.id);
                return false;
              }}
            >
              Download Subscribers
            </Link>
            <Link
              className={"btn btn-accent btn-sm"}
              target={"_blank"}
              href={listUrl(mailing_list.slug)}
            >
              View List Page
            </Link>
            <Link
              className={"btn btn-accent btn-sm"}
              href={`/admin/marketing/lists/${mailing_list.id}/welcome-email`}
            >
              Welcome Email
            </Link>
            <CopyUrl path={`/join/${mailing_list.slug}`}>
              <div className={"btn btn-accent btn-sm w-full"}>
                Copy URL / QR Code
              </div>
            </CopyUrl>
          </div>
        </div>
        <div className={"divider"} />
        <div className={"flex max-w-lg"}>
          <SubscriberCharts />
        </div>
      </div>
      <a ref={downloadLinkRef}></a>
    </>
  );
}
