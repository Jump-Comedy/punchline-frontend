import {useSelector} from "react-redux";
import {selectAccount} from "../store/account-slice";
import {useEffect, useState} from "react";
import {useLazyGetSeatingChartsQuery} from "../store/apiSlice";
import {SeatingChart} from "../models/models";

export default function useSeatingCharts() {
    const account = useSelector(selectAccount)
    const [getSeatingCharts] = useLazyGetSeatingChartsQuery()
    const [seatingCharts, setSeatingCharts] = useState<SeatingChart[]>()
    useEffect(() => {
        if (!account) return
        getSeatingCharts(account.id).then((r) => setSeatingCharts(r.data))
    }, [account])

    return seatingCharts

}