import {createSlice} from "@reduxjs/toolkit";
import {AppState} from "./store";
import {PosLocation} from "../models/models";
export const LOCAL_STORAGE_POS_KEY = "pos"

export interface PosState {
    location: PosLocation | undefined;
}

const initialState: PosState = {
    location: undefined
};

// @ts-ignore TODO
const posSlice = createSlice({
    name: 'pos',
    initialState,
    reducers: {
        initializePos(state) {
            const stored = localStorage.getItem(LOCAL_STORAGE_POS_KEY);
            if (stored) {
                state.location = JSON.parse(stored).posLocation
            }
        },
        assignPosLocation(state, action) {
            localStorage.setItem(LOCAL_STORAGE_POS_KEY, JSON.stringify({posLocation: action.payload}))
            state.location = action.payload
        },
        clearPosLocation(state) {
            localStorage.removeItem(LOCAL_STORAGE_POS_KEY)
            state.location = undefined
        }
    }
});

export const {assignPosLocation, clearPosLocation, initializePos} = posSlice.actions;

export const selectPosLocation = (state: AppState): PosLocation | undefined => state.pos?.location


export default posSlice.reducer
