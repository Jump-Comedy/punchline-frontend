"use client";
import { Form, Formik } from "formik";
import React, { useState } from "react";
import { FaAnglesRight } from "react-icons/fa6";
import { useRouter } from "next/navigation";
import { PageNameNew } from "@components/page-name-new";
import useAdPlatformAccounts from "@hooks/ad-platform-accounts";
import { useToastErrorHandler } from "@hooks/toast-error-handler";
import { useSelector } from "react-redux";
import ConnectAdPlatforms from "@components/connect-ad-platforms";
import {
  useLazyGetMetaBusinessesQuery,
  useUpdateMetaAdAccountsMutation,
} from "@store/adsSlice";
import { selectAccount } from "@store/account-slice";
import { RadioInput } from "@components/forms/radio-input";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import EmptyListState from "@components/empty-list-state";
import AdsHelpMessage from "@components/ad-campaigns/ads-help-message";
import { SelectInput } from "@components/forms/select-input";
import { useErrorHandler } from "@hooks/error-handler";

type SelectCampaignPlatformValues = {
  ad_platform_account_id: number;
};

export default function Page() {
  const { adPlatformAccounts, fetch } = useAdPlatformAccounts();
  const router = useRouter();
  const account = useSelector(selectAccount);
  const [userAccessToken, setUserAccessToken] = useState();
  const [metaBusinesses, setMetaBusinesses] = useState<
    { id: string; name: string }[]
  >([]);
  const [updateMetaAdAccounts] = useUpdateMetaAdAccountsMutation();
  const [getMetaBusinesses] = useLazyGetMetaBusinessesQuery();

  const onSubmit = useToastErrorHandler(
    async (values: SelectCampaignPlatformValues) => {
      router.push(
        `/admin/ad-campaigns/create/meta/${values.ad_platform_account_id}/campaign-name`,
      );
    },
  );

  const onFacebookSuccess = useErrorHandler(async (authResponse: any) => {
    setUserAccessToken(authResponse.accessToken);
    setMetaBusinesses(
      await getMetaBusinesses(authResponse.accessToken).unwrap(),
    );
  });

  const onBusinessSelect = useErrorHandler(
    async (values: { business_id: string }) => {
      if (!account) return;

      await updateMetaAdAccounts({
        business_id: values.business_id,
        account_id: account.id,
        user_access_token: userAccessToken,
      }).unwrap();
      setMetaBusinesses([]);
      fetch();
    },
    { showLoader: true },
  );

  if (!adPlatformAccounts) return <div>Loading...</div>;
  return (
    <div>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink href={"/admin/ad-campaigns"} text={"Campaigns"} />
        <BreadcrumbsLastItem text={"Select Ad Platform"} />
      </BreadcrumbsWrapper>
      <PageNameNew title={"Select Ad Platforms"}>
        <ConnectAdPlatforms onFacebookSuccess={onFacebookSuccess} />
      </PageNameNew>
      <AdsHelpMessage />
      {adPlatformAccounts.length !== 0 ? (
        <Formik
          initialValues={{
            ad_platform_account_id: 0,
          }}
          onSubmit={onSubmit}
        >
          {(props) => (
            <Form className={"max-w-xl"}>
              <div className={"flex flex-col gap-4"}>
                <div className="label">
                  <span className="label-text">
                    Select the platform account this campaign
                  </span>
                </div>
                {adPlatformAccounts.map((apa) => (
                  <div key={apa.id}>
                    <RadioInput
                      name={"ad_platform_account_id"}
                      defaultChecked={
                        `${apa.id}` === `${props.values.ad_platform_account_id}`
                      }
                      value={apa.id}
                      label={`${apa.ad_platform.name} (${apa.external_ad_account_identifier})`}
                    />
                  </div>
                ))}
                <div className={"flex justify-end w-full"}>
                  <button className={"btn btn-primary"}>
                    <FaAnglesRight />
                    Next
                  </button>
                </div>
              </div>
            </Form>
          )}
        </Formik>
      ) : (
        <EmptyListState
          list={adPlatformAccounts}
          message={
            "No accounts exist - start by connecting a social account. If you need help in doing this, email info@mycomedytickets.com"
          }
        />
      )}

      {metaBusinesses.length > 0 && (
        <dialog className="modal modal-open">
          <Formik
            initialValues={{ business_id: metaBusinesses[0].id }}
            onSubmit={onBusinessSelect}
          >
            <Form>
              <div className="modal-box">
                <h3 className="font-bold text-lg">
                  Select a Business to Connect
                </h3>
                <div className="py-4">
                  <SelectInput
                    name={"business_id"}
                    options={metaBusinesses}
                    optionValueField={"id"}
                    optionDisplayField={"name"}
                  />
                </div>
                <div className="modal-action">
                  <div>
                    {/* if there is a button in form, it will close the modal */}
                    <button className="btn">Submit</button>
                  </div>
                </div>
              </div>
            </Form>
          </Formik>
        </dialog>
      )}
    </div>
  );
}
