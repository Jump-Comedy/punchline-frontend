"use client";
import {
  useCreateCampaignMutation,
  useLazyGetCampaignQuery,
} from "@store/apiSlice";
import { useSelector } from "react-redux";
import { selectAccount } from "@store/account-slice";
import useTemplates from "@hooks/templates";
import React, { useEffect, useState, use } from "react";
import { FilterStrategy, SendStrategy } from "@models/models";
import { useRouter, useSearchParams } from "next/navigation";
import { ReadonlyURLSearchParams } from "next/dist/client/components/navigation";
import { getVenueAddress } from "@utils/venue";
import { getCondensedShowtimes } from "@components/variant-info";
import HtmlBuilder2 from "@components/html-builder2";
import toast from "react-hot-toast";
import useProduct from "@hooks/product";
import { useUpdateCampaignEmailContentMutation } from "@store/adsSlice";
import usePlatformUrl from "@hooks/platform-url";
import useLiveViewUrl from "@hooks/create-liveview-url";

export default function Page(props: any) {
  const params = use(props.params);
  const { product } = useProduct(params.productId);
  const searchParams = useSearchParams() as ReadonlyURLSearchParams;
  const campaignId = searchParams.get("campaignId");
  const account = useSelector(selectAccount);
  const { templates } = useTemplates("event-promo");
  const [createCampaign] = useCreateCampaignMutation();
  const [updateCampaignEmailContent] = useUpdateCampaignEmailContentMutation();
  const [getCampaign] = useLazyGetCampaignQuery();
  const [design, setDesign] = useState<string>();
  const router = useRouter();
  const { makeUrl } = usePlatformUrl();

  const next = async (design: string, html: string) => {
    // @ts-ignore
    try {
      let campaign;
      let campaign_id;
      if (campaignId) {
        await updateCampaignEmailContent({
          campaign_id: campaignId,
          body: html,
          editor_content: JSON.stringify(design),
        }).unwrap();
        campaignId;
        campaign_id = campaignId;
      } else {
        campaign = await createCampaign({
          productId: product?.id,
          accountId: account?.id,
          name: product?.title,
          editorContent: JSON.stringify(design),
          body: html,
          filterStrategy: FilterStrategy.SEND_TO_ALL,
          sendStrategy: SendStrategy.SEND_NOW,
          schedule: {
            payloads: [],
          },
          subscriberFilters: [],
        }).unwrap();
        campaign_id = campaign.id;
      }
      router.push(`/admin/events/${product?.id}/promote/${campaign_id}`);
    } catch (e: any) {
      toast.error(e.data.error[0]);
    }
  };
  const { createLiveViewUrl } = useLiveViewUrl();

  useEffect(() => {
    if (templates) {
      setDesign(templates[0].editor_content);
    } else if (campaignId) {
      getCampaign(campaignId).then((result) => {
        setDesign(result.data?.editorContent);
      });
    }
  }, [campaignId, getCampaign, templates]);

  if (!product || !design || !makeUrl || !createLiveViewUrl) return <div>Loading...</div>;
  return (
    <div className={"mt-32"}>
      <HtmlBuilder2
        back_label={"Back to Campaigns"}
        onBack={() => router.push(createLiveViewUrl("/live/admin/email-campaigns"))}
        title={`Campaign for ${product.title}`}
        onSave={next}
        initial_data={design}
        event_replacement_vars={{
          logo: account?.logoImage
            ? account.logoImage
            : "https://www.jumpcomedy.com/_next/image?url=https%3A%2F%2Fi.imgur.com%2FaQbAt4c.png&w=1080&q=75",
          thumbnail: product.thumbnail as string,
          title: product.title,
          description: product.description as string,
          venue_name: product.venueArrangement.venue.name,
          venue_address: getVenueAddress(product.venueArrangement.venue),
          permalink: makeUrl(`/e/${product.handle}`),
          showtime: getCondensedShowtimes(product),
        }}
      />
    </div>
  );
}
