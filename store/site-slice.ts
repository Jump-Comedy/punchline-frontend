import {createSlice} from "@reduxjs/toolkit";
import {AppState} from "./store";

export interface SiteState {
    site: any
}

const initialState: SiteState = {
    site: undefined,
};

const siteSlice = createSlice({
    name: 'site',
    initialState,
    reducers: {
        setSite(state, action) {
            state.site = action.payload
        }
    }
});

export const selectSite = (state: AppState): any => state.site.site

export const {setSite} = siteSlice.actions;


export default siteSlice.reducer