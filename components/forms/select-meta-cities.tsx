import {useLazySearchMetaCitiesQuery} from "../../store/adsSlice";
import {AsyncMultiSelect} from "./async-multi-select";
import {MetaCity} from "../../models/models";

type SelectMetaCitiesProps = {
    country_code: string
    access_token: string
    onChange: (val: any) => void
}
export default function SelectMetaCities({onChange, country_code, access_token}: SelectMetaCitiesProps) {
    const [searchMetaCities] = useLazySearchMetaCitiesQuery()

    async function search(search_string: string): Promise<MetaCity[]> {
        return await searchMetaCities({search_string, country_code, access_token}).unwrap()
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
