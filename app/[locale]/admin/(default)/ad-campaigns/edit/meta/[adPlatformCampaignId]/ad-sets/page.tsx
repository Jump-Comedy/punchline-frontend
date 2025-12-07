"use client";
import {
  useGetAdPlatformCampaignQuery,
  useGetMetaCampaignAdSetsQuery,
} from "@store/adsSlice";
import { PageNameNew } from "@components/page-name-new";
import React, { use } from "react";
import TableWrapper from "@components/tables/table-wrapper";
import TableColumn from "@components/tables/table-column";
import EmptyListState from "@components/empty-list-state";
import Link from "next/link";
import MetaCampaignTabs from "@components/ad-campaigns/meta-campaign-tabs";
import useMetaCampaign from "@hooks/meta-campaign";
import TableLink from "@components/tables/table-link";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import MetaAdSetStatus from "@components/ad-campaigns/meta-ad-set-status";
import { formatDate } from "@jumpcomedy/utils";
import { useDocumentTitle } from "usehooks-ts";

export default function Page(props: any) {
  const params = use(props.params);
  useDocumentTitle("Ad Sets");
  const { data: adSets, refetch: refetchAdSets } =
    useGetMetaCampaignAdSetsQuery(params.adPlatformCampaignId);
  const { data: adPlatformCampaign } = useGetAdPlatformCampaignQuery(
    params.adPlatformCampaignId,
  );
  const { meta_campaign } = useMetaCampaign(params.adPlatformCampaignId);

  if (!adPlatformCampaign || !adSets || !meta_campaign)
    return <div>Loading...</div>;
  return (
    <div>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink text={"Campaigns"} href={"/admin/ad-campaigns"} />
        <BreadcrumbsLastItem text={`${meta_campaign.name} Ad Sets`} />
      </BreadcrumbsWrapper>

      <MetaCampaignTabs
        activeId={"ad-sets"}
        adPlatformCampaignId={Number(params.adPlatformCampaignId)}
      />
      <PageNameNew title={`Ad Sets for ${meta_campaign.name}`}>
        <div className={"flex gap-x-2 items-end"}>
          <Link
            href={`/admin/ad-campaigns/edit/meta/${params.adPlatformCampaignId}/targeting`}
            className={"btn btn-primary btn-sm md:btn-md"}
          >
            Create Ad Set
          </Link>
        </div>
      </PageNameNew>

      {adSets.data.length > 0 ? (
        <TableWrapper>
          <thead className="bg-gray-50">
            <tr>
              <TableColumn heading={true}>Name</TableColumn>
              <TableColumn heading={true}>ID</TableColumn>
              <TableColumn heading={true}>Status</TableColumn>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {adSets.data.map((adSet: any) => (
              <tr key={adSet.id}>
                <TableColumn>
                  <TableLink
                    href={`/admin/ad-campaigns/edit/meta/${adPlatformCampaign.id}/ad-sets/${adSet.id}/ad-set-details`}
                  >
                    {adSet.name}
                  </TableLink>
                  <div className={"text-xs text-gray-500"}>
                    {formatDate(adSet.created_time)}
                  </div>
                </TableColumn>
                <TableColumn>{adSet.id}</TableColumn>
                <TableColumn>
                  <MetaAdSetStatus
                    status={adSet.status}
                    adPlatformAccountId={
                      adPlatformCampaign.ad_platform_account.id
                    }
                    metaAdSetId={adSet.id}
                    onSave={() => {
                      refetchAdSets();
                    }}
                  />
                </TableColumn>
              </tr>
            ))}
          </tbody>
        </TableWrapper>
      ) : (
        <EmptyListState message={"No Ad Sets exist."} list={adSets.data} />
      )}
    </div>
  );
}
