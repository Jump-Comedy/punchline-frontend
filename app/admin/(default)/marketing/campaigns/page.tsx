"use client";
import TableWrapper from "@components/tables/table-wrapper";
import TableColumn from "@components/tables/table-column";
import {
  useDeleteCampaignMutation,
  useLazyGetCampaignsQuery,
} from "@store/apiSlice";
import { MONTH_DAY_TIME_FORMAT } from "@utils/date";
import { MarketingTabs } from "@components/mailing-list-tabs";
import EmptyListState from "@components/empty-list-state";
import TableLink from "@components/tables/table-link";
import Link from "next/link";
import * as React from "react";
import { useCallback, useEffect, useState } from "react";
import { Campaign, CampaignStatus } from "@models/models";
import ReactPaginate from "react-paginate";
import {
  defaultPaginationInput,
  PaginationInput,
  usePagination,
} from "@hooks/pagination";
import { useSelector } from "react-redux";
import { selectAccount } from "@store/account-slice";
import { PageNameNew } from "@components/page-name-new";
import Image from "next/image";
import { useErrorHandler } from "@hooks/error-handler";
import ConfirmPromptButton from "@components/confirm-prompt-button";
import { useDocumentTitle } from "usehooks-ts";
import { useCloneEmailCampaignMutation } from "@store/adsSlice";
import { formatDate } from "@jumpcomedy/utils";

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
          for{" "}
          {formatDate(c.scheduledAt as Date, { format: MONTH_DAY_TIME_FORMAT })}
        </div>
      </div>
    )}
    {c.status === CampaignStatus.SENT.toString() && (
      <div className={"flex flex-col"}>
        <div className={"text-green-600 font-bold"}>
          Sent to {c.sentToCount}{" "}
        </div>
        <div className={"text-gray-500 text-xs"}>
          at {formatDate(c.sentAt, { format: MONTH_DAY_TIME_FORMAT })}
        </div>
      </div>
    )}
    {c.status === CampaignStatus.DRAFT.toString() && (
      <div className={"flex flex-col"}>
        <div className={"text-yellow-600 font-bold"}>Draft</div>
        <div className={"text-gray-500 text-xs"}>
          Updated at{" "}
          {formatDate(c.updated_at, { format: MONTH_DAY_TIME_FORMAT })}
        </div>
      </div>
    )}
  </>
);
export default function Page() {
  useDocumentTitle("Email Campaigns");
  const account = useSelector(selectAccount);
  const [getCampaigns] = useLazyGetCampaignsQuery();
  const [deleteCampaign] = useDeleteCampaignMutation();
  const [cloneCampaign] = useCloneEmailCampaignMutation();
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

  const cloneCampaignHandler = useErrorHandler(
    async (id: string) => {
      await cloneCampaign(id).unwrap();
      setRender((r) => r + 1);
    },
    { successMessage: "Successfully cloned" },
  );

  const deleteCampaignHandler = useErrorHandler(
    async (id: string) => {
      await deleteCampaign(id).unwrap();
      setRender((r) => r + 1);
    },
    { successMessage: "Successfully deleted" },
  );

  useEffect(() => {
    if (!account) return;
    loadItems(defaultPaginationInput);
  }, [account, status, loadItems]);

  const { pageCount, initialize, handlePageChange } = usePagination({
    loadItems,
  });

  if (!campaigns || !account) return <div>Loading...</div>;
  return (
    <>
      <MarketingTabs activeId={"campaigns"} />
      <PageNameNew title={"Campaigns"}>
        <Link
          className={"btn btn-primary"}
          href={"/admin/marketing/campaigns/select-design"}
        >
          Create Campaign
        </Link>
      </PageNameNew>
      <div className="join flex place-content-end">
        <button
          onClick={() => setStatus(undefined)}
          className={`btn btn-sm join-item ${!status && "btn-accent"}`}
        >
          All
        </button>
        <button
          onClick={() => setStatus(CampaignStatus.SENT)}
          className={`btn btn-sm join-item ${status === CampaignStatus.SENT ? "btn-accent" : ""}`}
        >
          Sent
        </button>
        <button
          onClick={() => setStatus(CampaignStatus.SCHEDULED)}
          className={`btn btn-sm join-item ${status === CampaignStatus.SCHEDULED ? "btn-accent" : ""}`}
        >
          Scheduled
        </button>
        <button
          onClick={() => setStatus(CampaignStatus.DRAFT)}
          className={`btn btn-sm join-item ${status === CampaignStatus.DRAFT ? "btn-accent" : ""}`}
        >
          Draft
        </button>
      </div>

      {campaigns && campaigns.length !== 0 ? (
        <>
          <div className={"hidden md:block"}>
            <TableWrapper>
              <thead className="bg-gray-50">
                <tr>
                  <TableColumn heading={true}>&nbsp;</TableColumn>
                  <TableColumn heading={true}>Subject</TableColumn>
                  <TableColumn heading={true}>Status</TableColumn>
                  <TableColumn heading={true}>Stats</TableColumn>
                  <TableColumn heading={true}>Clone</TableColumn>
                  {status !== CampaignStatus.SENT && (
                    <TableColumn heading={true}>Delete</TableColumn>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {campaigns.map((c) => (
                  <tr key={c.id}>
                    <TableColumn>
                      <div className="mask mask-squircle w-14 h-14">
                        <Image
                          src={c.thumbnail ? c.thumbnail : defaultThumbnail}
                          alt={c.name}
                          width={100}
                          height={100}
                        />
                      </div>
                    </TableColumn>
                    <TableColumn>
                      <div className={"flex flex-col"}>
                        <TableLink href={manageLink(c)}>{c.subject}</TableLink>
                        <div className={"text-xs text-gray-500"}>
                          <Link href={manageLink(c)}>{c.name}</Link>
                        </div>
                      </div>
                    </TableColumn>
                    <TableColumn>{statusInfo(c)}</TableColumn>
                    <TableColumn>{statsInfo(c)}</TableColumn>
                    <TableColumn>
                      <ConfirmPromptButton
                        classNames={"btn btn-accent btn-xs"}
                        buttonLabel={"Clone"}
                        onConfirm={async () => await cloneCampaignHandler(c.id)}
                      />
                    </TableColumn>
                    {status !== CampaignStatus.SENT && (
                      <TableColumn>
                        <ConfirmPromptButton
                          classNames={"btn btn-warning btn-xs"}
                          buttonLabel={"Delete"}
                          onConfirm={async () =>
                            await deleteCampaignHandler(c.id)
                          }
                        />
                      </TableColumn>
                    )}
                  </tr>
                ))}
              </tbody>
            </TableWrapper>
          </div>
          <div className={"md:hidden flex flex-col"}>
            {campaigns.map((c) => (
              <div key={`${c.id}-xs`} className={"flex flex-col"}>
                <div className={"flex"}>
                  <div className="avatar">
                    <div className="w-24 rounded">
                      <Image
                        src={c.thumbnail ? c.thumbnail : defaultThumbnail}
                        alt={c.name}
                        width={100}
                        height={100}
                      />
                    </div>
                  </div>
                  <div className={"flex flex-col p-2 gap-2"}>
                    <div>
                      <Link
                        className={"text-blue-700 text-sm font-bold"}
                        href={manageLink(c)}
                      >
                        {c.subject}
                      </Link>
                    </div>
                    <div>{statusInfo(c)}</div>
                    <div>{statsInfo(c)}</div>
                  </div>
                </div>
                <div className={"divider my-0.5"} />
              </div>
            ))}
          </div>
          <ReactPaginate
            onPageChange={handlePageChange}
            pageRangeDisplayed={5}
            pageCount={pageCount}
          />
        </>
      ) : (
        <EmptyListState list={campaigns} message={"No campaigns found."} />
      )}
    </>
  );
}
