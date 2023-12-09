import {useSelector} from "react-redux";
import {selectAccount} from "../store/account-slice";
import {useLazyGetSubscriptionCitiesQuery} from "../store/reportingSlice";
import {useEffect, useState} from "react";

export const useSubscriptionCities= () => {
    const account = useSelector(selectAccount)
    const [getSubscriptionCities] = useLazyGetSubscriptionCitiesQuery()
    const [cities, setCities] = useState<string[]>([])

    useEffect(() => {
        if (!account) return
        const load = async () => {
            setCities(await getSubscriptionCities(account.id).unwrap())
        }
        load()
    }, [account]);

    return cities



}