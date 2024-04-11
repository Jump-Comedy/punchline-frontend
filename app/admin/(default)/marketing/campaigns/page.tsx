"use client";
import TableWrapper from "../../../../../components/tables/table-wrapper";
import TableColumn from "../../../../../components/tables/table-column";
import {
  useDeleteCampaignMutation,
  useLazyGetCampaignsQuery,
} from "../../../../../store/apiSlice";
import { formatDate, MONTH_DAY_TIME_FORMAT } from "../../../../../utils/date";
import { MarketingTabs } from "../../../../../components/mailing-list-tabs";
import EmptyListState from "../../../../../components/empty-list-state";
import TableLink from "../../../../../components/tables/table-link";
import Link from "next/link";
import * as React from "react";
import { useCallback, useEffect, useState } from "react";
import { Campaign, CampaignStatus } from "../../../../../models/models";
import ReactPaginate from "react-paginate";
import {
  defaultPaginationInput,
  PaginationInput,
  usePagination,
} from "../../../../../hooks/pagination";
import { useSelector } from "react-redux";
import { selectAccount } from "../../../../../store/account-slice";
import { PageNameNew } from "../../../../../components/page-name-new";
import Image from "next/image";
import { useToastErrorHandler } from "../../../../../hooks/toast-error-handler";
import ConfirmPromptButton from "../../../../../components/confirm-prompt-button";

const defaultThumbnail =
  "https://images.unsplash.com/photo-1485115905815-74a5c9fda2f5?q=80&w=500&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

function coerceNullToZero(value: number) {
  if (!value) return 0;
  else return value;
}

const manageLink = (c: Campaign) =>
  c.status === "sent"
    ? `/admin/marketing/campaigns/${c.id}/finished`
    : `/admin/marketing/campaigns/email-builder?campaignId=${c.id}`;
const statsInfo = (c: Campaign) => (
  <div className={"flex flex-col gap-y-2"}>
    {(c.status === CampaignStatus.DRAFT.toString() ||
      c.status === CampaignStatus.SCHEDULED.toString()) && (
      <div className={"text-xs text-gray-500"}>
        Stats available after sending
      </div>
    )}

    {c.status === CampaignStatus.SENT.toString() && (
      <div className={"flex flex-row"}>
        <div className={"text-xs text-gray-500"}>O/C/B:</div>
        {coerceNullToZero(c.opens) === 0 ? (
          <div className={"text-xs text-gray-500"}>Stats available soon</div>
        ) : (
          <div className={"text-xs text-gray-500"}>
            {coerceNullToZero(c.opens)} / {coerceNullToZero(c.clicks)} /{" "}
            {coerceNullToZero(c.bounced)}
          </div>
        )}
      </div>
    )}

    {c.status === CampaignStatus.SENT.toString() && (
      <div className={"flex flex-row"}>
        <div className={"text-xs text-gray-500"}>Unsubscribes:</div>
        <div className={"text-xs text-gray-500"}>{c.unsubscribeCount}</div>
      </div>
    )}
    {c.status === CampaignStatus.SENT.toString() && (
      <div className={"flex flex-row"}>
        <div className={"text-xs text-gray-500"}>Orders:</div>
        <div className={"text-xs text-gray-500"}>{c.ordersGenerated}</div>
      </div>
    )}
  </div>
);
const statusInfo = (c: Campaign) => (
  <>
    {c.status === CampaignStatus.SCHEDULED.toString() && (
      <div className={"flex flex-col"}>
        <div className={"text-blue-500 font-bold"}>Scheduled</div>
        <div className={"text-gray-500 text-xs"}>
          {" "}
          for {formatDate(c.scheduledAt as Date, MONTH_DAY_TIME_FORMAT)}
        </div>
      </div>
    )}
    {c.status === CampaignStatus.SENT.toString() && (
      <div className={"flex flex-col"}>
        <div className={"text-green-600 font-bold"}>
          Sent to {c.sentToCount}{" "}
        </div>
        <div className={"text-gray-500 text-xs"}>
          at {formatDate(c.sentAt, MONTH_DAY_TIME_FORMAT)}
        </div>
      </div>
    )}
    {c.status === CampaignStatus.DRAFT.toString() && (
      <div className={"flex flex-col"}>
        <div className={"text-yellow-600 font-bold"}>Draft</div>
        <div className={"text-gray-500 text-xs"}>
          Updated at {formatDate(c.updated_at, MONTH_DAY_TIME_FORMAT)}
        </div>
      </div>
    )}
  </>
);
export default function Page() {
  const account = useSelector(selectAccount);
  const [getCampaigns] = useLazyGetCampaignsQuery();
  const [deleteCampaign] = useDeleteCampaignMutation();
  const [status, setStatus] = useState<CampaignStatus>();
  const [campaigns, setCampaigns] = useState<Campaign[]>();
  const [render, setRender] = useState(0);

  const loadItems = useCallback(
    async (input: PaginationInput) => {
      if (!account) return;
      const campaigns = await getCampaigns({
        ...input,
        accountId: account.id,
        status: status ? status.toString() : undefined,
      }).unwrap();
      setCampaigns(campaigns.items);
      initialize(campaigns.count);
    },
    [getCampaigns, account, status, render],
  );

  const deleteCampaignHandler = useToastErrorHandler(async (id: string) => {
    await deleteCampaign(id).unwrap();
    setRender((r) => r + 1);
  }, "Successfully deleted");

  useEffect(() => {
    if (!account) return;
    loadItems(defaultPaginationInput);
  }, [account, status, loadItems]);

  const { pageCount, initialize, handlePageChange } = usePagination({
    loadItems,
  });

  if (!campaigns || !account) return <div>Loading...</div>;
  return (
    <div>Campaigns currently unavailable. Working on getting them back up.</div>
  );
}
