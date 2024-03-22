import {createSlice} from "@reduxjs/toolkit";
import {AppState} from "./store";

export type CreatAdCampaignState = {
    name: string
    ad_platform_account_id: number
    ad_platform_name: string
    campaign_objective: string
    ad_platform_identifier: string
    country: string
}

const initialState: CreatAdCampaignState = {
    name: "",
    campaign_objective: "",
    ad_platform_name: "",
    ad_platform_identifier: "",
    ad_platform_account_id: -1,
    country: "CA"
};

const adCampaignSlice = createSlice({
    name: 'adCampaign',
    initialState,
    reducers: {
        addNameAndPlatformInfo(state, action) {
            state.name = action.payload.name
            state.ad_platform_account_id = action.payload.ad_platform_account_id
            state.ad_platform_identifier = action.payload.ad_platform_identifier
            state.ad_platform_name = action.payload.ad_platform_name
        },
        addCampaignObjective(state, action) {
            state.campaign_objective = action.payload.campaign_objective
        }
    }
});

export const selectCreateAdCampaign = (state: AppState) => (state.adCampaign);

export const {addNameAndPlatformInfo, addCampaignObjective} = adCampaignSlice.actions;

export default adCampaignSlice.reducer
