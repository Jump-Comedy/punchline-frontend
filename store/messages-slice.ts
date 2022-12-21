import {createSlice} from "@reduxjs/toolkit";
import {AppState} from "./store";


export interface MessagesState {
    errors: string[];
    success: string[]

}

const initialState: MessagesState = {
    errors: [],
    success: []
};

// @ts-ignore TODO
const messagesSlice = createSlice({
    name: 'messages',
    initialState,
    reducers: {
        addError(state, action) {
            if (Array.isArray(action.payload)) {
                action.payload.map( (m: string) => state.errors.push(m))
            } else {
                state.errors.push(action.payload)
            }
        },
        addSuccess(state, action) {
            if (Array.isArray(action.payload)) {
                action.payload.map( (m: string) => state.success.push(m))
            } else {
                state.success.push(action.payload)
            }
        },
        clearMessages(state) {
            state.errors = []
            state.success = []
        }
    }
});

export const selectErrors = (state: AppState): string[] => state.messages.errors;
export const selectSuccess = (state: AppState): string[] => state.messages.success;

export const {addError, addSuccess, clearMessages} = messagesSlice.actions;

export default messagesSlice.reducer
