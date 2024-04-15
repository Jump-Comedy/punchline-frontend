"use client";
import { PageNameNew } from "@components/page-name-new";
import MetaCampaignTabs from "@components/ad-campaigns/meta-campaign-tabs";
import useMetaCampaign from "@hooks/meta-campaign";
import React from "react";
import dayjs from "dayjs";
import { fromUtcString } from "@store/meta-create-ad-set-slice";
import {
  useDeleteMetaCampaignMutation,
  useGetAdPlatformCampaignQuery,
  useUpdateMetaCampaignMutation,
} from "@store/adsSlice";
import { useRouter } from "next/navigation";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import ConfirmPromptButton from "@components/confirm-prompt-button";
import { TextInput } from "@components/forms/text-input";
import { EditableField } from "@components/forms/editable-field";
import MetaCampaignStatus from "@components/ad-campaigns/meta-campaign-status";
import { useErrorHandler } from "@hooks/error-handler";

export default function Page({ params }: any) {
  const { meta_campaign, refetchMetaCampaign } = useMetaCampaign(
    params.adPlatformCampaignId,
  );
  const { data: adPlatformCampaign } = useGetAdPlatformCampaignQuery(
    params.adPlatformCampaignId,
  );
  const [deleteMetaCampaign] = useDeleteMetaCampaignMutation();
  const router = useRouter();
  const [updateMetaCampaign] = useUpdateMetaCampaignMutation();
  const deleteCampaign = useErrorHandler(
    async () => {
      if (!adPlatformCampaign) return;
      await deleteMetaCampaign({
        ad_platform_account_id: adPlatformCampaign.ad_platform_account.id,
        meta_campaign_id: meta_campaign.id,
      }).unwrap();
      router.push("/admin/ad-campaigns");
    },
    { successMessage: "Successfully deleted", showLoader: true },
  );

  const onNameSave = useErrorHandler(
    async (values: any) => {
      if (!adPlatformCampaign) return;
      await updateMetaCampaign({
        field: "name",
        value: values.name,
        meta_campaign_id: meta_campaign.id,
        ad_platform_account_id: adPlatformCampaign.ad_platform_account.id,
      }).unwrap();
      refetchMetaCampaign();
    },
    { showLoader: true, successMessage: "Saved campaign name" },
  );

  if (!meta_campaign || !adPlatformCampaign) return <div>Loading...</div>;
  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink text={"Campaigns"} href={"/admin/ad-campaigns"} />
        <BreadcrumbsLastItem text={`${meta_campaign.name} Details`} />
      </BreadcrumbsWrapper>

      <MetaCampaignTabs
        activeId={"campaign-details"}
        adPlatformCampaignId={Number(params.adPlatformCampaignId)}
      />
      <PageNameNew title={"Campaign Details"} />

      <div className="overflow-x-auto">
        <table className="table table-lg">
          <tbody>
            <tr>
              <th>Name</th>
              <td>
                <EditableField
                  initialValues={{ name: meta_campaign.name }}
                  display={meta_campaign.name}
                  onSave={onNameSave}
                >
                  {(props: any) => <TextInput name={"name"} />}
                </EditableField>
              </td>
            </tr>
            <tr>
              <th>Status</th>
              <td>
                <MetaCampaignStatus
                  adPlatformAccountId={
                    adPlatformCampaign.ad_platform_account.id
                  }
                  metaCampaignId={meta_campaign.id}
                  status={meta_campaign.status}
                  onSave={() => {
                    refetchMetaCampaign();
                  }}
                />
              </td>
            </tr>
            <tr>
              <th>Objective</th>
              <td>{meta_campaign.objective}</td>
            </tr>
            <tr>
              <th>Start Time</th>
              <td>
                {dayjs(fromUtcString(meta_campaign.start_time)).format(
                  "MMM DD, YYYY h:mm A",
                )}
              </td>
            </tr>
            <tr>
              <th>Campaign ID</th>
              <td>{meta_campaign.id}</td>
            </tr>
            <tr>
              <th>Delete</th>
              <td>
                <ConfirmPromptButton
                  buttonLabel={"Delete Campaign"}
                  onConfirm={() => deleteCampaign()}
                  classNames={"btn btn-sm btn-warning"}
                />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
