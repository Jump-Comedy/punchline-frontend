"use client";
import { PageNameNew } from "@components/page-name-new";
import useAdCampaigns from "@hooks/ad-campaigns";
import Link from "next/link";
import TableWrapper from "@components/tables/table-wrapper";
import TableColumn from "@components/tables/table-column";
import TableLink from "@components/tables/table-link";
import EmptyListState from "@components/empty-list-state";
import { formatDate2 } from "@utils/date";

export default function Page() {
  const { adCampaigns } = useAdCampaigns();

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
                      {formatDate2(ad.inserted_at)}
                    </div>
                  </TableLink>
                </TableColumn>
                <TableColumn>
                  {ad.ad_platform_account.ad_platform.name}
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
