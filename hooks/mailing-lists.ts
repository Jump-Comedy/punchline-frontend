import {useSelector} from "react-redux";
import {selectAccount} from "../store/account-slice";
import {useLazyGetMailingListsQuery} from "../store/apiSlice";
import {useEffect, useState} from "react";
import {MailingList} from "../models/models";

export default function useMailingLists() {
    const account = useSelector(selectAccount)
    const [getMailingLists] = useLazyGetMailingListsQuery()
    const [mailingLists, setMailingLists] = useState<MailingList[]>()
    const [render, setRender] = useState(0)

    const refetch = () => {
        setRender(r => r +1)
    }

    useEffect(() => {
        if (!account) return
        const load = async () => {
            try {
                setMailingLists(await getMailingLists(account.id).unwrap())
            } catch (e: any) {

            }
        }
        load()
    }, [account, render])

    return {mailingLists, refetch}
}