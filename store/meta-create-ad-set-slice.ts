import {MetaCity, metaPlatforms, UTC_DATE_FORMAT} from "../models/ad-campaigns";
import dayjs from "dayjs";
import {createSlice} from "@reduxjs/toolkit";
import {AppState} from "./store";

dayjs.extend(require('dayjs/plugin/utc'))
dayjs.extend(require('dayjs/plugin/timezone'))
dayjs.extend(require('dayjs/plugin/customParseFormat'))
export interface MetaCreateAdSetState {
    name: string
    campaign_objective: string
    cities: MetaCity[]
    country: string
    radius: number
    custom_audience_ids: string[]
    budget_type: string
    bid_amount: number
    budget_amount: number
    pixel_id: string
    start_time: string | null
    end_time: string | null
    platforms_ids: string[]
    ad_platform_account_id: string
}

const initialState: MetaCreateAdSetState = {
    name: "",
    campaign_objective: "OUTCOME_SALES",
    cities: [],
    country: "CA",
    bid_amount: 20,
    budget_amount: 500,
    budget_type: "lifetime_budget",
    custom_audience_ids: [],
    end_time: toUtcString(dayjs().add(2, "w").toDate()),
    start_time: toUtcString(dayjs().toDate()),
    pixel_id: "",
    radius: 10,
    platforms_ids: metaPlatforms.map(m => m.id),
    ad_platform_account_id: ""
}

const metaCreateAdSetSlice = createSlice({
    name: 'metaCreateAdSet',
    initialState,
    reducers: {
        setMetaCreateAdSetNameAndObjective(state, action) {
            console.log('action pay load ', action.payload)
            state.name = action.payload.name
            state.campaign_objective = action.payload.campaign_objective
            state.ad_platform_account_id = action.payload.ad_platform_account_id
        },
        setMetaCreateAdSetTargeting(state, action) {
            const values = action.payload
            state.custom_audience_ids = [values.custom_audience_ids]
            state.platforms_ids = values.platform_ids
            state.cities = values.cities
            state.country = values.country
        },
        setMetaCreateAdSetDetails(state, action) {
            const values = action.payload
            state.pixel_id = values.pixel_id
            state.start_time = values.start_time
            state.end_time = values.end_time
            state.budget_type = values.budget_type
            state.budget_amount = values.budget_amount
            state.bid_amount = values.bid_amount
        }
    }
});

export function toUtcString(date: Date | null): string | null {
    if (date == null) return null
    // @ts-ignore
    const d = dayjs.utc(date)
    return d.isValid() ? d.format(UTC_DATE_FORMAT) : null
}

export function fromUtcString(date: string | null): Date | null {
    if (date == null) return null
    // @ts-ignore
    const d = dayjs.utc(date, UTC_DATE_FORMAT)
    return d.isValid() ? d.toDate() : null
}

export const selectMetaCreateAdSetState = (state: AppState): MetaCreateAdSetState | undefined => state.metaCreateAdSet

export default metaCreateAdSetSlice.reducer

export const {setMetaCreateAdSetTargeting, setMetaCreateAdSetDetails, setMetaCreateAdSetNameAndObjective} = metaCreateAdSetSlice.actions;
