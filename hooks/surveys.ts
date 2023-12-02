import {useSelector} from "react-redux";
import {selectAccount} from "../store/account-slice";
import {useEffect, useState} from "react";
import {useLazyGetSurveysQuery} from "../store/apiSlice";
import {Survey} from "../models/models";

export default function useSurveys() {
    const account = useSelector(selectAccount)
    const [getSurveys] = useLazyGetSurveysQuery()
    const [surveys, setSurveys] = useState<Survey[]>()
    useEffect(() => {
        if (!account) return
        getSurveys(account.id).then((r) => setSurveys(r.data?.items))
    }, [account])

    return surveys
}