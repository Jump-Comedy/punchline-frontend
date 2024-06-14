"use client";
import TableWrapper from "@components/tables/table-wrapper";
import TableColumn from "@components/tables/table-column";
import SmallThumbnail from "@components/small-thumbnail";
import ConfirmPromptButton from "@components/confirm-prompt-button";
import React, { useEffect, useState } from "react";
import {
  useCreateMetaAdMutation,
  useDeleteAdCreativeMutation,
  useGetAdPlatformCampaignQuery,
  useLazyGetMetaAdCreativesQuery,
} from "@store/adsSlice";
import { MetaAdCreativePreview } from "@components/ad-campaigns/meta-ad-creative-preview";
import AdsImageUploader from "@components/media/ad-image-uploader";
import { PageNameNew } from "@components/page-name-new";
import { ToastContainer } from "react-toastify";
import { useRouter } from "next/navigation";
import MetaAdSetTabs from "@components/ad-campaigns/meta-ad-set-tabs";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import useMetaCampaign from "@hooks/meta-campaign";
import useMetaAdSetByCampaign from "@hooks/meta-ad-set-by-campaign";
import { useErrorHandler } from "@hooks/error-handler";

export default function Page({ params }: any) {
  const { data: adPlatformCampaign } = useGetAdPlatformCampaignQuery(
    params.adPlatformCampaignId,
  );
  const [createMetaAd] = useCreateMetaAdMutation();
  const [deleteAdCreative] = useDeleteAdCreativeMutation();
  const [showImageUploader, setShowImageUploader] = useState<any>();
  const [previewAdCreativeId, setPreviewAdCreativeId] = useState<string>();
  const [getAdCreatives] = useLazyGetMetaAdCreativesQuery();
  const [render, setRender] = useState(0);
  const [adCreatives, setAdCreatives] = useState<any>();
  const router = useRouter();
  const { meta_campaign } = useMetaCampaign(params.adPlatformCampaignId);
  const { meta_ad_set } = useMetaAdSetByCampaign(
    params.adPlatformCampaignId,
    params.metaAdSetId,
  );

  useEffect(() => {
    if (!adPlatformCampaign) return;
    getAdCreatives(adPlatformCampaign.ad_platform_account.id).then((r) =>
      setAdCreatives(r.data),
    );
  }, [adPlatformCampaign, render, getAdCreatives]);

  const createAd = useErrorHandler(
    async (meta_ad_creative_id: number) => {
      await createMetaAd({
        ad_platform_campaign_id: params.adPlatformCampaignId,
        meta_ad_set_id: params.metaAdSetId,
        meta_ad_creative_id: meta_ad_creative_id,
      }).unwrap();
      router.push(
        `/admin/ad-campaigns/edit/meta/${params.adPlatformCampaignId}/ad-sets/${params.metaAdSetId}/ads`,
      );
    },
    { successMessage: "Ad Created Successfully" },
  );

  const deleteAdCreativeHandler = useErrorHandler(
    async (adCreativeId: string) => {
      if (!adPlatformCampaign) return;
      await deleteAdCreative({
        meta_ad_creative_id: adCreativeId,
        ad_platform_account_id: adPlatformCampaign.ad_platform_account.id,
      }).unwrap();
      setRender((r) => r + 1);
    },
    { successMessage: "Deleted successfully" },
  );

  if (!adPlatformCampaign || !adCreatives || !meta_campaign || !meta_ad_set)
    return <div>Loading...</div>;
  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink text={"Campaigns"} href={"/admin/ad-campaigns"} />
        <BreadcrumbsLink
          text={`${meta_campaign.name} Ad Sets`}
          href={`/admin/ad-campaigns/edit/meta/${adPlatformCampaign.id}/ad-sets`}
        />
        <BreadcrumbsLastItem text={`Create Ad in ${meta_ad_set.name}`} />
      </BreadcrumbsWrapper>
      <ToastContainer />
      <MetaAdSetTabs
        activeId={"create-ad"}
        metaAdSetId={params.metaAdSetId}
        adPlatformCampaignId={adPlatformCampaign.id}
      />

      <PageNameNew title={"Ad Creatives for Ads"}>
        <button
          type={"button"}
          className={"btn btn-primary"}
          onClick={() => setShowImageUploader(true)}
        >
          Create Ad Creative
        </button>
      </PageNameNew>
      <TableWrapper>
        <thead className="bg-gray-50">
          <tr>
            <td></td>
            <TableColumn heading={true}>Name</TableColumn>
            <TableColumn heading={true}>Preview</TableColumn>
            <TableColumn heading={true}>Create Ad</TableColumn>
            <TableColumn heading={true}>ID</TableColumn>
            <TableColumn heading={true}>Delete</TableColumn>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {adCreatives.data.map((ac: any) => (
            <tr key={ac.id}>
              <TableColumn>
                <SmallThumbnail title={ac.name} url={ac.thumbnail_url} />
              </TableColumn>
              <TableColumn>{ac.name}</TableColumn>
              <TableColumn>
                <button
                  className={"btn btn-xs btn-accent"}
                  onClick={() => setPreviewAdCreativeId(ac.id)}
                >
                  Preview
                </button>
              </TableColumn>
              <TableColumn>
                <button
                  className={"btn btn-xs btn-accent"}
                  onClick={() => createAd(ac.id)}
                >
                  Use to Create Ad
                </button>
              </TableColumn>
              <TableColumn>{ac.id}</TableColumn>
              <TableColumn>
                <ConfirmPromptButton
                  classNames={"btn btn-xs btn-warning"}
                  buttonLabel={"Delete"}
                  onConfirm={() => deleteAdCreativeHandler(ac.id)}
                />
              </TableColumn>
            </tr>
          ))}
        </tbody>
      </TableWrapper>

      {previewAdCreativeId && (
        <dialog className={`modal ${previewAdCreativeId ? "modal-open" : ""}`}>
          <div className="modal-box max-w-xl h-fit">
            <div className={"flex justify-center gap-x-2 mb-2"}>
              <button
                className={"btn"}
                type={"button"}
                onClick={() => setPreviewAdCreativeId(undefined)}
              >
                Close
              </button>
            </div>

            <MetaAdCreativePreview
              metaAdCreativeId={previewAdCreativeId}
              adPlatformAccountId={adPlatformCampaign.ad_platform_account.id}
            />
          </div>
        </dialog>
      )}

      {showImageUploader && (
        <dialog className={`modal ${showImageUploader ? "modal-open" : ""}`}>
          <div className="modal-box max-w-2xl h-fit">
            <AdsImageUploader
              onClose={() => setShowImageUploader(false)}
              onCreate={(adCreative) => {
                setRender((r) => r + 1);
              }}
              adPlatformAccountId={adPlatformCampaign.ad_platform_account.id}
            />
          </div>
        </dialog>
      )}
    </>
  );
}
