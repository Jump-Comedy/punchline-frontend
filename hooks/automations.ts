import {useSelector} from "react-redux";
import {selectAccount} from "../store/account-slice";
import {useEffect, useState} from "react";
import {Automation} from "../models/models";
import {useLazyGetAutomationsQuery} from "../store/apiSlice";

export const useAutomations = () => {
    const account = useSelector(selectAccount)

    const [automations, setAutomations] = useState<Automation[]>()
    const [getAutomations] = useLazyGetAutomationsQuery()
    useEffect(() => {
        if (!account) return
        getAutomations(account.id).then(r => setAutomations(r.data))
    }, [account])

    return automations

}