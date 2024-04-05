"use client";
import {
  useDeleteMetaAdMutation,
  useGetAdPlatformCampaignQuery,
  useGetMetaCampaignAdSetsQuery,
  useLazyGetMetaAdsInAdSetsQuery,
} from "@store/adsSlice";
import { PageNameNew } from "@components/page-name-new";
import React, { useEffect, useState } from "react";
import { useToastErrorHandler } from "@hooks/toast-error-handler";
import TableActionHeader from "@components/tables/table-action-header";
import TableWrapper from "@components/tables/table-wrapper";
import TableColumn from "@components/tables/table-column";
import EmptyListState from "@components/empty-list-state";
import { MetaAdPreview } from "@components/ad-campaigns/meta-ad-preview";
import ConfirmPromptButton from "@components/confirm-prompt-button";
import Link from "next/link";
import MetaTabs from "@components/ad-campaigns/meta-tabs";
import MetaAdSet from "@components/ad-campaigns/meta-ad-set";
import useMetaCampaign from "@hooks/meta-campaign";
import CreateNew from "@components/create-new";
import { useRouter, useSearchParams } from "next/navigation";

export default function Page({ params }: any) {
  const searchParams = useSearchParams();
  const selectedAdSetId = searchParams.get("selectedAdSetId") as string;
  const { data: adSets } = useGetMetaCampaignAdSetsQuery(
    params.adPlatformCampaignId,
  );
  const { data: adPlatformCampaign } = useGetAdPlatformCampaignQuery(
    params.adPlatformCampaignId,
  );
  const [getAds] = useLazyGetMetaAdsInAdSetsQuery();
  const [ads, setAds] = useState<any>({ data: [] });
  const [previewAdId, setPreviewAdId] = useState<string>();
  const [deleteMetaAd] = useDeleteMetaAdMutation();
  const [renderAds, setRenderAds] = useState(0);
  const [adSetId, setAdSetId] = useState<string>();
  const { meta_campaign } = useMetaCampaign(params.adPlatformCampaignId);
  const router = useRouter();

  useEffect(() => {
    if (!adSets || !adSets.data.length || adSetId) return;
    if (selectedAdSetId) {
      setAdSetId(selectedAdSetId);
    } else {
      setAdSetId(adSets.data[0].id);
    }
  }, [adSets, adSetId, selectedAdSetId]);

  useEffect(() => {
    if (!adPlatformCampaign || !adSetId) return;
    getAds({
      ad_platform_campaign_id: adPlatformCampaign.id,
      meta_ad_set_id: adSetId,
    }).then((r) => setAds(r.data));
  }, [adSetId, adPlatformCampaign, renderAds, getAds]);

  const deleteAdHandler = useToastErrorHandler(async (adId: string) => {
    if (!adPlatformCampaign) return;
    await deleteMetaAd({
      meta_ad_id: adId,
      ad_platform_account_id: adPlatformCampaign.ad_platform_account.id,
    }).unwrap();
    setRenderAds((r) => r + 1);
  }, "Deleted successfully");

  if (!adPlatformCampaign || !adSets || !meta_campaign)
    return <div>Loading...</div>;
  return (
    <div>
      <MetaTabs
        activeId={"ad-sets"}
        metaAdSetId={adSetId}
        adPlatformCampaignId={Number(params.adPlatformCampaignId)}
      />
      <PageNameNew title={`Ad Sets for ${meta_campaign.name}`}>
        <div className={"flex gap-x-2 items-end"}>
          {adSets.data.length < 80 && (
            <div className="dropdown">
              <div tabIndex={0} role="button" className="btn m-1">
                More Ad Sets
              </div>
              <ul
                tabIndex={0}
                className="dropdown-content z-[1] menu p-2 shadow bg-base-100 rounded-box w-52"
              >
                {adSets.data.map((adSet: any) => (
                  <li key={adSet.id}>
                    <button
                      onClick={() => {
                        setAdSetId(adSet.id);
                      }}
                    >
                      {adSet.name} ({adSet.id})
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <Link
            href={`/admin/ad-campaigns/edit/meta/${params.adPlatformCampaignId}/targeting`}
            className={"btn btn-primary"}
          >
            Create Ad Set
          </Link>
        </div>
      </PageNameNew>

      {adSets.data.length === 0 && (
        <div className={"flex flex-col gap-2"}>
          <p>
            This campaign has no ad sets. Ads go inside ad sets so start by
            creating an ad set.
          </p>
          <div className={"w-36"}>
            <CreateNew
              label={"Create Ad Set"}
              onClick={() => {
                router.push(
                  `/admin/ad-campaigns/edit/meta/${params.adPlatformCampaignId}/targeting`,
                );
              }}
            />
          </div>
        </div>
      )}
      {adSetId && (
        <div className={"flex gap-x-2 items-center"}>
          <MetaAdSet
            metaAdSetId={adSetId}
            adPlatformAccountId={adPlatformCampaign.ad_platform_account.id}
          />
        </div>
      )}

      {adSets.data.length !== 0 && (
        <div className={"mt-4"}>
          <TableActionHeader
            title={"Ads"}
            linkText={"Create Ad"}
            linkHref={`/admin/ad-campaigns/edit/meta/${params.adPlatformCampaignId}/ad-sets/${adSetId}/create-ad`}
            description={"These are the ads created for this ad set."}
          />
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
                    <TableColumn>{ad.status}</TableColumn>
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
        </div>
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
    </div>
  );
}
