"use client";
import TableWrapper from "@components/tables/table-wrapper";
import TableColumn from "@components/tables/table-column";
import ConfirmPromptButton from "@components/confirm-prompt-button";
import EmptyListState from "@components/empty-list-state";
import { MetaAdPreview } from "@components/ad-campaigns/meta-ad-preview";
import React, { useEffect, useState, use } from "react";
import {
  useDeleteMetaAdMutation,
  useGetAdPlatformCampaignQuery,
  useLazyGetMetaAdsInAdSetsQuery,
  useUpdateMetaAdMutation,
} from "@store/adsSlice";
import { PageNameNew } from "@components/page-name-new";
import Link from "next/link";
import MetaAdSetTabs from "@components/ad-campaigns/meta-ad-set-tabs";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import useMetaAdSetByCampaign from "@hooks/meta-ad-set-by-campaign";
import useMetaCampaign from "@hooks/meta-campaign";
import { useErrorHandler } from "@hooks/error-handler";

export default function Page(props: any) {
  const params = use(props.params);
  const [getAds] = useLazyGetMetaAdsInAdSetsQuery();
  const [ads, setAds] = useState<any>({ data: [] });
  const [previewAdId, setPreviewAdId] = useState<string>();
  const [deleteMetaAd] = useDeleteMetaAdMutation();
  const [renderAds, setRenderAds] = useState(0);
  const { data: adPlatformCampaign } = useGetAdPlatformCampaignQuery(
    params.adPlatformCampaignId,
  );
  const { meta_ad_set } = useMetaAdSetByCampaign(
    params.adPlatformCampaignId,
    params.metaAdSetId,
  );
  const { meta_campaign } = useMetaCampaign(params.adPlatformCampaignId);
  const [updateAd] = useUpdateMetaAdMutation();

  const toggleStatus = useErrorHandler(
    async (metaAdId: string, status: string) => {
      if (!adPlatformCampaign) return;
      await updateAd({
        ad_platform_account_id: adPlatformCampaign.ad_platform_account.id,
        meta_ad_id: metaAdId,
        field: "status",
        value: status === "ACTIVE" ? "PAUSED" : "ACTIVE",
      }).unwrap();
      setRenderAds((r) => r + 1);
    },
    { successMessage: "Status updated" },
  );

  useEffect(() => {
    if (!adPlatformCampaign) return;
    getAds({
      ad_platform_campaign_id: adPlatformCampaign.id,
      meta_ad_set_id: params.metaAdSetId,
    }).then((r) => setAds(r.data));
  }, [adPlatformCampaign, renderAds, getAds, params.metaAdSetId]);

  const deleteAdHandler = useErrorHandler(
    async (adId: string) => {
      if (!adPlatformCampaign) return;
      await deleteMetaAd({
        meta_ad_id: adId,
        ad_platform_account_id: adPlatformCampaign.ad_platform_account.id,
      }).unwrap();
      setRenderAds((r) => r + 1);
    },
    { successMessage: "Deleted successfully" },
  );

  if (!ads || !adPlatformCampaign || !meta_campaign || !meta_ad_set)
    return <div>Loading...</div>;
  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink text={"Campaigns"} href={"/admin/ad-campaigns"} />
        <BreadcrumbsLink
          text={`${meta_campaign.name} Ad Sets`}
          href={`/admin/ad-campaigns/edit/meta/${adPlatformCampaign.id}/ad-sets`}
        />
        <BreadcrumbsLastItem text={`${meta_ad_set.name} Ads`} />
      </BreadcrumbsWrapper>

      <MetaAdSetTabs
        activeId={"ads"}
        metaAdSetId={params.metaAdSetId}
        adPlatformCampaignId={adPlatformCampaign.id}
      />

      <PageNameNew title={"Ads"}>
        <Link
          className={"btn btn-primary"}
          href={`/admin/ad-campaigns/edit/meta/${params.adPlatformCampaignId}/ad-sets/${params.metaAdSetId}/create-ad`}
        >
          Ad Creative
        </Link>
      </PageNameNew>
      {ads.data.length !== 0 ? (
        <TableWrapper>
          <thead className="bg-gray-50">
            <tr>
              <TableColumn heading={true}>Name</TableColumn>
              <TableColumn heading={true}>Status</TableColumn>
              <TableColumn heading={true}>Preview</TableColumn>
              <TableColumn heading={true}>Delete</TableColumn>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {ads.data.map((ad: any) => (
              <tr key={ad.id}>
                <TableColumn>{ad.name}</TableColumn>
                <TableColumn>
                  <input
                    type="checkbox"
                    onClick={() => {
                      toggleStatus(ad.id, ad.status);
                    }}
                    className="toggle toggle-success"
                    checked={ad.status === "ACTIVE"}
                  />
                </TableColumn>
                <TableColumn>
                  <button
                    onClick={() => setPreviewAdId(ad.id)}
                    className={"btn btn-xs btn-accent"}
                  >
                    Preview
                  </button>
                </TableColumn>
                <TableColumn>
                  <ConfirmPromptButton
                    classNames={"btn btn-xs btn-warning"}
                    buttonLabel={"Delete"}
                    onConfirm={() => deleteAdHandler(ad.id)}
                  />
                </TableColumn>
              </tr>
            ))}
          </tbody>
        </TableWrapper>
      ) : (
        <EmptyListState list={ads.data} message={"No ads published"} />
      )}

      {previewAdId && (
        <dialog className={`modal ${previewAdId ? "modal-open" : ""}`}>
          <div className="modal-box max-w-xl h-fit">
            <div className={"flex justify-center gap-x-2 mb-2"}>
              <button
                className={"btn"}
                type={"button"}
                onClick={() => setPreviewAdId(undefined)}
              >
                Close
              </button>
            </div>

            <MetaAdPreview
              metaAdId={previewAdId}
              adPlatformAccountId={adPlatformCampaign.ad_platform_account.id}
            />
          </div>
        </dialog>
      )}
    </>
  );
}
