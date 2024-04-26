import React from "react";
import { Form, Formik } from "formik";
import { TextInput } from "../forms/text-input";
import { RadioInput } from "../forms/radio-input";
import {
  useCreateMetaCampaignMutation,
  useGetMetaCampaignObjectivesQuery,
  useLazyGetMetaAdPixelsQuery,
  useLazyGetMetaPagesQuery,
} from "@store/adsSlice";
import { useRouter } from "next/navigation";
import { useNonModalErrorHandler } from "@hooks/error-handler";

type Inputs = { name: string; campaign_objective: string };
type CreateMetaCampaignProps = {
  adPlatformAccountId: string;
};
export default function CreateMetaCampaign({
  adPlatformAccountId,
}: CreateMetaCampaignProps) {
  const router = useRouter();
  const { data: metaCampaignObjectives } = useGetMetaCampaignObjectivesQuery();
  const [getMetaAdPixels] = useLazyGetMetaAdPixelsQuery();
  const [getMetaPages] = useLazyGetMetaPagesQuery();
  const [createAdCampaign] = useCreateMetaCampaignMutation();

  async function validateMetaPixelExists() {
    const pixels = await getMetaAdPixels(adPlatformAccountId).unwrap();
    if (pixels.data.length === 0) {
      throw new Error(
        "No Meta Pixels found for this account - please configure one in Meta first. Meta Pixels are used to track how well an ad is performing. Without it you would have no idea if the money you are spending is worth it.",
      );
    }
  }

  async function validateFacebookPagesExist() {
    const pages = await getMetaPages(adPlatformAccountId).unwrap();
    if (pages.data.length === 0) {
      throw new Error(
        "No Facebook Pages found for this account - please configure one in Meta first.",
      );
    }
  }

  const onSubmit = useNonModalErrorHandler(
    async (values: Inputs) => {
      if (values.campaign_objective === "OUTCOME_SALES") {
        await validateMetaPixelExists();
      }
      await validateFacebookPagesExist();
      const payload = {
        name: values.name,
        campaign_objective: values.campaign_objective,
        ad_platform_account_id: adPlatformAccountId,
      };
      const campaignId = await createAdCampaign(payload).unwrap();
      router.push(`/admin/ad-campaigns/edit/meta/${campaignId}/targeting`);
    },
    { showLoader: true },
  );

  if (!metaCampaignObjectives) return <div>Loading...</div>;
  return (
    <>
      <Formik
        initialValues={{ name: "", campaign_objective: "OUTCOME_SALES" }}
        onSubmit={onSubmit}
      >
        {(props) => (
          <Form className={"flex flex-col gap-y-4"}>
            <TextInput name={"name"} label={"Campaign Name"} />
            <div>
              <span className="label-text">
                What kind of campaign would you like to create?
              </span>
              <div className={"flex flex-col gap-y-2"}>
                {metaCampaignObjectives.map((type, idx) => (
                  <div key={type.id} className={"flex flex-col"}>
                    <div>
                      <RadioInput
                        checked={props.values.campaign_objective === type.key}
                        value={type.key}
                        name={"campaign_objective"}
                        label={type.title}
                      />
                    </div>
                    <div>
                      <div className={"text-xs text-gray-500"}>
                        {type.description}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className={"flex justify-center"}>
              <button type={"submit"} className={"btn btn-primary"}>
                Next
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </>
  );
}
