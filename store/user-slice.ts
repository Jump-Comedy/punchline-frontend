import {createSlice} from "@reduxjs/toolkit";
import {AppState} from "./store";
import {User} from "@medusajs/medusa";


export interface UserState {
    admin: User | undefined

}

const initialState: UserState = {
    admin: undefined,
};

// @ts-ignore TODO
const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        setAdmin(state, action) {
            state.admin = action.payload
        }
    }
});

export const selectAdmin = (state: AppState): User | undefined => state.user.admin;

export const {setAdmin} = userSlice.actions;

export default userSlice.reducer
