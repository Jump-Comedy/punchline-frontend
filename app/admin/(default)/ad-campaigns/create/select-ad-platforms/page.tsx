"use client"
import {Form, Formik} from "formik";
import React from "react";
import {FaAnglesRight} from "react-icons/fa6";
import {useRouter} from "next/navigation";
import {PageNameNew} from "../../../../../../components/page-name-new";
import useAdPlatformAccounts from "../../../../../../hooks/ad-platform-accounts";
import {useAppDispatch} from "../../../../../../store/store";
import {useToastErrorHandler} from "../../../../../../hooks/toast-error-handler";
import {addNameAndPlatformInfo, selectCreateAdCampaign} from "../../../../../../store/ad-campaign-slice";
import {TextInput} from "../../../../../../components/forms/text-input";
import {useSelector} from "react-redux";
import ConnectAdPlatforms from "../../../../../../components/connect-ad-platforms";
import {useUpdateMetaAdAccountsMutation} from "../../../../../../store/adsSlice";
import {selectAccount} from "../../../../../../store/account-slice";
import {RadioInput} from "../../../../../../components/forms/radio-input";

type SelectCampaignPlatformValues = {
    name: string
    ad_platform_account_id: number
}

export default function Page() {
    const {adPlatformAccounts, fetch} = useAdPlatformAccounts()
    const router = useRouter()
    const dispatch = useAppDispatch()
    const createAdCampaign = useSelector(selectCreateAdCampaign)
    const account = useSelector(selectAccount)

    const [updateMetaAdAccounts] = useUpdateMetaAdAccountsMutation()


    const onSubmit = useToastErrorHandler(async (values: SelectCampaignPlatformValues) => {
        dispatch(addNameAndPlatformInfo(values))
        router.push("/admin/ad-campaigns/create/meta/select-campaign-objectives")
    })

    const onFacebookSuccess = useToastErrorHandler(async (authResponse: any) => {
        if (!account) return
        await updateMetaAdAccounts({
            sluat: authResponse.accessToken,
            user_id: authResponse.userID,
            account_id: account.id
        }).unwrap()
        fetch()
    }, "Accounts added successfully")

    if (!adPlatformAccounts || !createAdCampaign) return <div>Loading...</div>
    return <div>
        <PageNameNew title={"Select Ad Platforms"}/>
        {adPlatformAccounts.length === 0 ? <ConnectAdPlatforms onFacebookSuccess={onFacebookSuccess}/> :
        <Formik initialValues={ {
            name: createAdCampaign.name,
            ad_platform_account_id: createAdCampaign.ad_platform_account_id
        } } onSubmit={onSubmit}>{props => <Form className={"max-w-xl"}>
            <div className={"flex flex-col gap-4"}>
                <TextInput placeholder={"Something to identify your campaign"} name={"name"} label={"Campaign Name"}/>
                <div className="label">
                    <span className="label-text">Select the platform account this campaign</span>
                </div>
                {adPlatformAccounts.map(apa => <div key={apa.id}>
                    <RadioInput name={"ad_platform_account_id"}
                                   defaultChecked={`${apa.id}` === `${createAdCampaign.ad_platform_account_id}`}
                                   value={apa.id}
                                   label={`${apa.ad_platform.name} (${apa.external_ad_account_identifier})`}/>
                </div>)}
                <div className={"flex justify-end w-full"}>
                    <button className={"btn btn-primary"}>
                        <FaAnglesRight />
                        Select Audiences
                    </button>
                </div>
            </div>
        </Form>}</Formik>}
    </div>
}
