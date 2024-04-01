import {MetaCity, metaPlatforms, UTC_DATE_FORMAT} from "../models/ad-campaigns";
import dayjs from "dayjs";
import {createSlice} from "@reduxjs/toolkit";
import {AppState} from "./store";

dayjs.extend(require('dayjs/plugin/utc'))
dayjs.extend(require('dayjs/plugin/timezone'))
dayjs.extend(require('dayjs/plugin/customParseFormat'))
export interface MetaCreateAdSetState {
    cities: MetaCity[]
    country: string
    radius: number
    custom_audience_ids: string[]
    budget_type: string
    bid_amount: number
    budget_amount: number
    pixel_ids: string[]
    start_time: string
    end_time: string
    platforms_ids: string[]
}

const initialState: MetaCreateAdSetState = {
    cities: [],
    country: "",
    bid_amount: 20,
    budget_amount: 500,
    budget_type: "lifetime_budget",
    custom_audience_ids: [],
    end_time: toUtcString(dayjs().add(2, "w").toDate()),
    start_time: toUtcString(dayjs().toDate()),
    pixel_ids: [],
    radius: 10,
    platforms_ids: metaPlatforms.map(m => m.id)
}

const metaCreateAdSetSlice = createSlice({
    name: 'metaCreateAdSet',
    initialState,
    reducers: {
        setMetaCreateAdSetTargeting(state, action) {
            const values = action.payload
            state.custom_audience_ids = [values.custom_audience_ids]
            state.platforms_ids = values.platform_ids
            state.cities = values.cities
            state.country = values.country
        },
        setMetaCreateAdSetDetails(state, action) {
            const values = action.payload
            state.pixel_ids = values.pixel_ids
            state.start_time = values.start_time
            state.end_time = values.end_time
            state.budget_type = values.budget_type
            state.budget_amount = values.budget_amount
            state.bid_amount = values.bid_amount
        }
    }
});

export function toUtcString(date: Date): string {
    // @ts-ignore
    return dayjs.utc(date).format(UTC_DATE_FORMAT)
}

export function fromUtcString(date: string): Date {
    // @ts-ignore
    return dayjs.utc(date, UTC_DATE_FORMAT).toDate()
}

export const selectMetaCreateAdSetState = (state: AppState): MetaCreateAdSetState | undefined => state.metaCreateAdSet

export default metaCreateAdSetSlice.reducer

export const {setMetaCreateAdSetTargeting, setMetaCreateAdSetDetails} = metaCreateAdSetSlice.actions;
