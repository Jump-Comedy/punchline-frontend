import {useLazySearchMetaCitiesQuery} from "../../store/adsSlice";
import {AsyncMultiSelect} from "./async-multi-select";
import {MetaCity} from "../../models/models";

type SelectMetaCitiesProps = {
    countryCode: string
    adPlatformAccountId: number
    onChange: (val: any) => void
}
export default function SelectMetaCities({onChange, countryCode, adPlatformAccountId}: SelectMetaCitiesProps) {
    const [searchMetaCities] = useLazySearchMetaCitiesQuery()

    async function search(search_string: string): Promise<MetaCity[]> {
        return await searchMetaCities({search_string, country_code: countryCode, ad_platform_account_id: adPlatformAccountId}).unwrap()
    }
    return <>
        <AsyncMultiSelect
            getOptionLabel={(city: MetaCity) => city.name}
            getOptionValue={(city: MetaCity) => city.key}
            onChange={onChange}
            getValues={search}
            label={"Cities"}/>
    </>
}
