import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { toastOptions } from "@utils/toast-options";
import { CampaignValues } from "@components/campaign-form-fields";
import { useLazyGetCampaignQuery } from "@store/apiSlice";
import { useSelector } from "react-redux";
import { selectAccount } from "@store/account-slice";
import { getVariantShowtimeOnly } from "@components/variant-info";
import { useLazyGetCampaignFromAmplifyQuery } from "@store/adsSlice";

export default function useCampaignInitialValues(campaignId: string) {
  const [initialValues, setInitialValues] = useState<CampaignValues>();
  const [getCampaign] = useLazyGetCampaignQuery();
  const [getCampaignFromAmplify] = useLazyGetCampaignFromAmplifyQuery();
  const account = useSelector(selectAccount);

  useEffect(() => {
    if (!account) return;
    const load = async () => {
      try {
        const campaign = await getCampaign(campaignId).unwrap();
        const amplify_campaign =
          await getCampaignFromAmplify(campaignId).unwrap();
        setInitialValues({
          id: campaign.id,
          name: campaign.name,
          subject: campaign.subject,
          fromEmailName: campaign.fromEmailName
            ? campaign.fromEmailName
            : account.fromEmailName,
          replyToEmail: campaign.replyToEmail
            ? campaign.replyToEmail
            : account.replyToEmail,
          accountId: campaign.account?.id,
          status: campaign.status,
          body: campaign.body,
          subscriberFilters: campaign.subscriberFilters,
          schedule: campaign.schedule?.payloads
            ? campaign.schedule
            : {
                payloads: [],
              },
          subscriberCount: campaign.mailingList.subscriberCount,
          filterStrategy: campaign.filterStrategy,
          sendStrategy: campaign.sendStrategy,
          sendToSubscriberStartPosition: campaign.sendToSubscriberStartPosition,
          sendToSubscriberEndPosition: campaign.sendToSubscriberEndPosition,
          excludedAudiences: campaign.excludedAudiences.map((a) => ({
            id: a.id,
            title: `${a.product.title} - ${getVariantShowtimeOnly(a)}`,
          })),
          excludedOpenedCampaigns: campaign.excludedOpenedCampaigns.map(
            (a) => ({
              id: a.id,
              title: a.name,
            }),
          ),
          included_labels: amplify_campaign.included_labels,
          excluded_labels: amplify_campaign.excluded_labels,
          included_variants: amplify_campaign.included_variants,
        });
      } catch (e: any) {
        toast.warning("Could not load campaign ", toastOptions);
      }
    };
    load();
  }, [account]);

  return initialValues;
}
