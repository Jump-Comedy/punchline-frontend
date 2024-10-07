"use client";
import { PageNameNew } from "@components/page-name-new";
import useAdCampaigns from "@hooks/ad-campaigns";
import Link from "next/link";
import TableWrapper from "@components/tables/table-wrapper";
import TableColumn from "@components/tables/table-column";
import TableLink from "@components/tables/table-link";
import EmptyListState from "@components/empty-list-state";
import { formatDate } from "@jumpcomedy/utils";
import { useState } from "react";
import MetaCloneCampaign from "@components/meta-clone-campaign";
import { useDocumentTitle } from "usehooks-ts";

export default function Page() {
  useDocumentTitle("Ad Campaigns");
  const { adCampaigns, refetch } = useAdCampaigns();
  const [adToClone, setAdToClone] = useState<any>(undefined);

  if (!adCampaigns) return <div>Loading...</div>;
  return (
    <>
      <PageNameNew title={"Ad Campaigns"}>
        <Link
          href={"/admin/ad-campaigns/create"}
          className={"btn btn-primary btn-sm md:btn-md"}
        >
          Create Ad Campaign
        </Link>
      </PageNameNew>

      {adCampaigns.length !== 0 ? (
        <TableWrapper>
          <thead className="bg-gray-50">
            <tr>
              <TableColumn heading={true}>Name</TableColumn>
              <TableColumn heading={true}>Platform</TableColumn>
              <TableColumn heading={true}>Clone</TableColumn>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {adCampaigns.map((ad) => (
              <tr key={`${ad.id}`}>
                <TableColumn>
                  <TableLink
                    href={`/admin/ad-campaigns/edit/meta/${ad.id}/ad-sets`}
                  >
                    {ad.name}
                    <div className={"text-gray-500 text-xs"}>
                      {formatDate(ad.inserted_at)}
                    </div>
                  </TableLink>
                </TableColumn>
                <TableColumn>
                  {ad.ad_platform_account.ad_platform.name}
                  <div className={"text-xs text-gray-500"}>
                    Ad account:{" "}
                    {ad.ad_platform_account.external_ad_account_identifier}
                  </div>
                </TableColumn>
                <TableColumn>
                  <button
                    onClick={() => setAdToClone(ad)}
                    className={"btn btn-accent btn-xs"}
                  >
                    Clone
                  </button>
                </TableColumn>
              </tr>
            ))}
          </tbody>
        </TableWrapper>
      ) : (
        <EmptyListState list={adCampaigns} message={"No ad campaigns exist."} />
      )}

      {adToClone && (
        <MetaCloneCampaign
          name={`Copy of ${adToClone.name}`}
          onCancel={() => setAdToClone(undefined)}
          onSuccess={() => {
            refetch();
            setAdToClone(undefined);
          }}
          meta_campaign_id={adToClone.external_campaign_identifier}
          ad_platform_account_id={adToClone.ad_platform_account.id}
        />
      )}
    </>
  );
}
