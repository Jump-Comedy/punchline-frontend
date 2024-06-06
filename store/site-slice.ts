import { createSlice } from "@reduxjs/toolkit";
import { AppState } from "./store";
import { Brand } from "@models/models";

export interface SiteState {
  brand?: Brand;
  isLoading: boolean;
}

const initialState: SiteState = {
  brand: undefined,
  isLoading: false,
};

const siteSlice = createSlice({
  name: "site",
  initialState,
  reducers: {
    setBrand(state, action) {
      state.brand = action.payload;
    },
    setIsLoading(state, action) {
      state.isLoading = action.payload;
    },
  },
});

export const selectBrand = (state: AppState): Brand | undefined =>
  state.site.brand;
export const selectIsLoading = (state: AppState): any => state.site.isLoading;

export const { setBrand, setIsLoading } = siteSlice.actions;

export default siteSlice.reducer;
