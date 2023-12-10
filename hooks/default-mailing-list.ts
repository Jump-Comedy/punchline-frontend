import {useLazyGetDefaultMailingListForAccountQuery} from "../store/apiSlice";
import {selectAccount} from "../store/account-slice";
import {useSelector} from "react-redux";
import {useEffect, useState} from "react";
import {MailingList} from "../models/models";

export const useDefaultMailingList = () => {
    const [getDefaultMailingList] = useLazyGetDefaultMailingListForAccountQuery()
    const account = useSelector(selectAccount)
    const [mailingList, setMailingList] = useState<MailingList>()


    useEffect(() => {
        if (!account) return
        const load = async () => {
            setMailingList(await getDefaultMailingList(account.id).unwrap())
        }
        load()
    }, [account])

    return mailingList

}