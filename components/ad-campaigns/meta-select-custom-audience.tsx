import {
  useGetMetaCustomAudiencesQuery,
  useGetSignedCustomAudienceTosQuery,
} from "@store/adsSlice";
import React, { useEffect } from "react";
import Select from "react-select";

export default function MetaSelectCustomAudience({
  adPlatformAccountId,
  onShowAudienceBuilder,
  render,
  meta_ad_account_id,
  customAudiences,
  onChange,
}: {
  adPlatformAccountId: string;
  meta_ad_account_id: string;
  onShowAudienceBuilder?: () => void;
  render: number;
  customAudiences?: { id: string; name: string }[];
  onChange: (value: { id: string; name: string }[]) => void;
}) {
  const { data: metaCustomAudiences, refetch: refetchCustomAudiences } =
    useGetMetaCustomAudiencesQuery(adPlatformAccountId);
  const { data: hasSignedTos } =
    useGetSignedCustomAudienceTosQuery(adPlatformAccountId);

  useEffect(() => {
    refetchCustomAudiences();
  }, [render, refetchCustomAudiences]);

  if (!metaCustomAudiences || !hasSignedTos) return <div>Loading...</div>;
  return (
    <div className={"flex flex-col gap-y-2"}>
      <div className={"flex gap-x-2 items-center"}>
        {metaCustomAudiences.length == 0 ? (
          <div>No lookalike audiences exist.</div>
        ) : (
          <Select
            defaultValue={customAudiences}
            options={metaCustomAudiences}
            isMulti={true}
            getOptionLabel={(o) => o.name}
            getOptionValue={(o) => o.id}
            isDisabled={hasSignedTos === "0"}
            onChange={(value) => {
              onChange(value as any);
            }}
          ></Select>
        )}
        {onShowAudienceBuilder && (
          <div className={"pb-2 flex items-center"}>
            <button
              disabled={hasSignedTos === "0"}
              type={"button"}
              className={"btn btn-primary btn-sm"}
              onClick={() => onShowAudienceBuilder()}
            >
              Create New Lookalike Audience
            </button>
          </div>
        )}
      </div>
      {hasSignedTos === "0" && (
        <div className={"text-sm"}>
          Creating lookalike audiences unavailable as you have not signed
          Meta&apos;s Custom Audience Terms of Service.{" "}
          <a
            className={"link font-bold"}
            target={"_blank"}
            href={`https://business.facebook.com/ads/manage/customaudiences/tos/?act=${meta_ad_account_id}`}
          >
            Click here
          </a>{" "}
          to sign it and then refresh this page.
        </div>
      )}
    </div>
  );
}
