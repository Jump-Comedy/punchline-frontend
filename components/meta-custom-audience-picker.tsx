import {useGetMetaCustomAudiencesQuery} from "../store/adsSlice";
import AudienceBuilder, {AudienceSelectorSelectedItem} from "./audience-builder";
import {useState} from "react";

export default function MetaCustomAudiencePicker({adPlatformAccountId}: {adPlatformAccountId: string}) {
    const {data: metaCustomAudiences} = useGetMetaCustomAudiencesQuery(adPlatformAccountId)
    const [showAudienceBuilder, setShowAudienceBuilder] = useState(false)
    if (!metaCustomAudiences) return <div>Loading...</div>
    const createAudience = (items: AudienceSelectorSelectedItem[]) => {

    }
    return <div>

        {metaCustomAudiences.length == 0 && <div>
            No custom audiences exist.  <button onClick={() => setShowAudienceBuilder(true)} className={"btn btn-link"}>Create one.</button>
        </div>}

        {showAudienceBuilder && <dialog className={`modal ${showAudienceBuilder ? 'modal-open' : ''}`}>
            <div className="modal-box h-full">
                <h3 className="font-bold text-lg">Create Audience</h3>
                <AudienceBuilder onCancel={() => setShowAudienceBuilder(false)} onSuccess={createAudience}/>
            </div>
        </dialog>}
    </div>

}
