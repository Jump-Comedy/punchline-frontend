import {createSlice} from "@reduxjs/toolkit";
import {AppState} from "./store";


export interface MessagesState {
    messages: string[];
}

const initialState: MessagesState = {
    messages: []
};

// @ts-ignore TODO
const messagesSlice = createSlice({
    name: 'messages',
    initialState,
    reducers: {
        addMessages(state, action) {
            action.payload.map( (m: string) => state.messages.push(m))
        },
        clearMessages(state) {
            state.messages = []
        }
    }
});

export const selectMessages = (state: AppState): string[] => state.messages.messages;
export const {addMessages, clearMessages} = messagesSlice.actions;

export default messagesSlice.reducer
