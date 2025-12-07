"use client";
import { PageNameNew } from "@components/page-name-new";
import MetaCampaignTabs from "@components/ad-campaigns/meta-campaign-tabs";
import useMetaCampaign from "@hooks/meta-campaign";
import React, { use } from "react";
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
import GridItem from "@components/grid-item";

export default function Page(props0: any) {
  const params = use(props0.params);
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

      <GridItem label={"Name"}>
        <EditableField
          initialValues={{ name: meta_campaign.name }}
          display={meta_campaign.name}
          onSave={onNameSave}
        >
          {(props: any) => <TextInput name={"name"} />}
        </EditableField>
      </GridItem>
      <GridItem label={"Status"}>
        <MetaCampaignStatus
          adPlatformAccountId={adPlatformCampaign.ad_platform_account.id}
          metaCampaignId={meta_campaign.id}
          status={meta_campaign.status}
          onSave={() => {
            refetchMetaCampaign();
          }}
        />
      </GridItem>
      <GridItem label={"Objective"}>{meta_campaign.objective}</GridItem>
      <GridItem label={"Start Time"}>
        {dayjs(fromUtcString(meta_campaign.start_time)).format(
          "MMM DD, YYYY h:mm A",
        )}
      </GridItem>
      <GridItem label={"Delete"}>
        <ConfirmPromptButton
          buttonLabel={"Delete Campaign"}
          onConfirm={() => deleteCampaign()}
          classNames={"btn btn-sm btn-warning"}
        />
      </GridItem>
    </>
  );
}
