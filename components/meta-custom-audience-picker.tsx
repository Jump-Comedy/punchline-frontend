import {useCreateCustomAudienceMutation, useGetMetaCustomAudiencesQuery} from "../store/adsSlice";
import AudienceBuilder, {AudienceSelectorSelectedItem} from "./audience-builder";
import {useState} from "react";
import {useSelector} from "react-redux";
import {selectAccount} from "../store/account-slice";
import {useAdminUser} from "../hooks/admin-user";

export default function MetaCustomAudiencePicker({adPlatformAccountId, onUpdate}: {adPlatformAccountId: string, onUpdate: () => void}) {
    const account = useSelector(selectAccount)
    const user = useAdminUser()
    const [createCustomAudience] = useCreateCustomAudienceMutation()
    const [showAudienceBuilder, setShowAudienceBuilder] = useState(false)
    if (!account) return <div>Loading...</div>
    const createAudience = async (items: AudienceSelectorSelectedItem[], name: string) => {
        if (!account || !user) return
        const payload = {
            audience_name: name,
            audience_segments: items,
            ad_platform_account_id: adPlatformAccountId,
            provider: 'medusa',
            provider_action: 'get-emails-by-audience-segment',
            account_id: account.id,
            provider_api_token: user.apiToken
        }
        await createCustomAudience(payload).unwrap()
        onUpdate()
    }
    return <div>

        <button className={"btn btn-primary btn-sm"} onClick={() => setShowAudienceBuilder(true)}>Create New Audience</button>

        {showAudienceBuilder && <dialog className={`modal ${showAudienceBuilder ? 'modal-open' : ''}`}>
            <div className="modal-box h-full">
                <h3 className="font-bold text-lg">Create Audience</h3>
                <AudienceBuilder onCancel={() => setShowAudienceBuilder(false)} onSuccess={createAudience}/>
            </div>
        </dialog>}
    </div>

}
