import {createSlice} from "@reduxjs/toolkit";
import {AppState} from "./store";

export interface AdCampaignState {
    name: string
    adPlatformAccountIds: string[]
}

const initialState: AdCampaignState = {
    name: "",
    adPlatformAccountIds: []
};

const adCampaignSlice = createSlice({
    name: 'adCampaign',
    initialState,
    reducers: {
        addAdPlatformsAndName(state, action) {
            state.adPlatformAccountIds = action.payload.adPlatformAccountIds
            state.name = action.payload.name
        },
    }
});

export const selectAdPlatformsAndName = (state: AppState): {
    name: string
    adPlatformAccountIds: string[]
} => ({name: state.adCampaign.name, adPlatformAccountIds: state.adCampaign.adPlatformAccountIds});

export const {addAdPlatformsAndName} = adCampaignSlice.actions;

export default adCampaignSlice.reducer
