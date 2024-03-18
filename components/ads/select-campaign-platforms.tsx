import useAdPlatformAccounts from "../../hooks/ad-platform-accounts";
import {Form, Formik} from "formik";
import {CheckboxInput} from "../forms/checkbox-input";
import {useToastErrorHandler} from "../../hooks/toast-error-handler";

type SelectCampaignPlatformValues = {
    adPlatformAccountIds: string[]
}


export default function SelectCampaignPlatforms() {

    const {adPlatformAccounts} = useAdPlatformAccounts()
    const onSubmit = useToastErrorHandler(async (values: SelectCampaignPlatformValues) => {

    })

    if (!adPlatformAccounts) return <div>Loading...</div>
    return <div>
        <Formik initialValues={ {
            adPlatformAccountIds: []
        } } onSubmit={onSubmit}>{props => <Form>
            <div className={"flex flex-col gap-4"}>
                {adPlatformAccounts.map(apa => <div key={apa.id}>
                    <CheckboxInput name={"adPlatformAccountIds"}
                                   value={apa.id}
                                   label={`${apa.ad_platform.name} (${apa.external_ad_account_identifier})`}/>
                </div>)}

            </div>
        </Form>}</Formik>
    </div>



}
