import {useSelector} from "react-redux";
import {selectAccount} from "../store/account-slice";
import {useEffect, useState} from "react";
import {useLazyGetSeatingChartsQuery, useLazyGetSeatingChartTemplatesQuery} from "../store/apiSlice";
import {SeatingChart} from "../models/models";

export default function useSeatingCharts(templatesOnly?: boolean) {
    const account = useSelector(selectAccount)
    const [getSeatingChartTemplates] = useLazyGetSeatingChartTemplatesQuery()
    const [getSeatingCharts] = useLazyGetSeatingChartsQuery()
    const [seatingCharts, setSeatingCharts] = useState<SeatingChart[]>()
    useEffect(() => {
        if (!account) return
        if (templatesOnly) {
            getSeatingChartTemplates().then((r) => setSeatingCharts(r.data))
        } else {
            getSeatingCharts(account.id).then((r) => setSeatingCharts(r.data))
        }
    }, [account])

    return seatingCharts

}
