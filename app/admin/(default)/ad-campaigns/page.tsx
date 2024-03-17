"use client"
import {PageNameNew} from "../../../../components/page-name-new";
import useAdCampaigns from "../../../../hooks/ad-campaigns";

export default function Page() {
    const {adCampaigns} = useAdCampaigns()

    if (!adCampaigns) return <div>Loading...</div>
    return <>
        <PageNameNew title={"Ad Campaigns"}>
            <button className={"btn btn-primary"}>Create Ad Campaign</button>
        </PageNameNew>

        {JSON.stringify(adCampaigns, null, 2)}

    </>

}
