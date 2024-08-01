import MetaSelectCustomAudience from "@components/ad-campaigns/meta-select-custom-audience";
import React, { useState } from "react";
import AudienceBuilder from "@components/audience-builder";
import { useGetAdPlatformCampaignQuery } from "@store/adsSlice";

export default function MetaCustomAudienceWrapper({
  adPlatformCampaignId,
  customAudiences,
  onChange,
}: {
  adPlatformCampaignId: string;
  customAudiences?: { id: string; name: string }[];
  onChange: (value: { id: string; name: string }[]) => void;
}) {
  const { data: adPlatformCampaign } =
    useGetAdPlatformCampaignQuery(adPlatformCampaignId);
  const [refetchCustomAudiences, setRefetchCustomAudiences] = useState(0);
  const [showAudienceBuilder, setShowAudienceBuilder] = useState(false);
  if (!adPlatformCampaign) return <div>Loading...</div>;
  return (
    <div>
      <MetaSelectCustomAudience
        customAudiences={customAudiences}
        meta_ad_account_id={
          adPlatformCampaign.ad_platform_account.external_ad_account_identifier
        }
        onChange={onChange}
        render={refetchCustomAudiences}
        adPlatformAccountId={adPlatformCampaign.ad_platform_account.id}
        onShowAudienceBuilder={() => {
          setShowAudienceBuilder(true);
        }}
      />

      {showAudienceBuilder && (
        <dialog className={`modal ${showAudienceBuilder ? "modal-open" : ""}`}>
          <div className="modal-box h-full">
            <h3 className="font-bold text-lg mb-2">Create Audience</h3>
            <AudienceBuilder
              adPlatformAccountId={adPlatformCampaign.ad_platform_account.id}
              onCancel={() => setShowAudienceBuilder(false)}
              onCreate={() => {
                setRefetchCustomAudiences((r) => r + 1);
                setShowAudienceBuilder(false);
              }}
            />
          </div>
        </dialog>
      )}
    </div>
  );
}
