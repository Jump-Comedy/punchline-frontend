"use client";
import { PageNameNew } from "@components/page-name-new";
import useAdCampaigns from "@hooks/ad-campaigns";
import Link from "next/link";
import TableWrapper from "@components/tables/table-wrapper";
import TableColumn from "@components/tables/table-column";
import TableLink from "@components/tables/table-link";
import EmptyListState from "@components/empty-list-state";

export default function Page() {
  const { adCampaigns } = useAdCampaigns();

  if (!adCampaigns) return <div>Loading...</div>;
  return (
    <>
      <PageNameNew title={"Ad Campaigns"}>
        <Link href={"/admin/ad-campaigns/create"} className={"btn btn-primary"}>
          Create Ad Campaign
        </Link>
      </PageNameNew>

      {adCampaigns.length !== 0 ? (
        <TableWrapper>
          <thead className="bg-gray-50">
            <tr>
              <TableColumn heading={true}>Name</TableColumn>
              <TableColumn heading={true}>Platforms</TableColumn>
              <TableColumn heading={true}>Edit</TableColumn>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {adCampaigns.map((ad) => (
              <tr key={`${ad.id}`}>
                <TableColumn>{ad.name}</TableColumn>
                <TableColumn>
                  {ad.ad_platform_campaigns
                    .map((apc) => apc.ad_platform_account.ad_platform.name)
                    .join(", ")}
                </TableColumn>
                <TableColumn>
                  <TableLink
                    href={`/admin/ad-campaigns/edit/meta/${ad.ad_platform_campaigns[0].id}/ad-sets`}
                  >
                    Edit
                  </TableLink>
                </TableColumn>
              </tr>
            ))}
          </tbody>
        </TableWrapper>
      ) : (
        <EmptyListState list={adCampaigns} message={"No ad campaigns exist."} />
      )}
    </>
  );
}
