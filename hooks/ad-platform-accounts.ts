import {useSelector} from "react-redux";
import {useEffect, useState} from "react";
import {selectAccount} from "../store/account-slice";
import {AdPlatformAccount} from "../models/models";
import {useLazyGetAdPlatformAccountsQuery} from "../store/adsSlice";

export default function useAdPlatformAccounts() {
    const account = useSelector(selectAccount)
    const [adPlatformAccounts, setAdPlatformAccounts] = useState<AdPlatformAccount[]>()
    const [getAdPlatformAccounts] = useLazyGetAdPlatformAccountsQuery()

    useEffect(() => {
        if (!account) return
        getAdPlatformAccounts(account.id).then(r => setAdPlatformAccounts(r.data))

    }, [account]);

    return {adPlatformAccounts}
}
