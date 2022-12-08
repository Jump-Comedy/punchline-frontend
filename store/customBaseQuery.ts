import type {BaseQueryFn, FetchArgs, FetchBaseQueryError,} from '@reduxjs/toolkit/query'
import {fetchBaseQuery} from '@reduxjs/toolkit/query'
import {addMessages, clearMessages} from "./messages-slice";
import {store} from "./store";

const baseQuery = fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_MEDUSA_BASE_URL as string,
    prepareHeaders: (headers, { getState, endpoint }) => {
        headers.set('Authorization', `Bearer mytoken`) // TODO
        return headers
    },
    credentials: 'include', // This allows server to set cookies
})
export const baseQueryWithReauth: BaseQueryFn<
    string | FetchArgs,
    unknown,
    FetchBaseQueryError
    > = async (args, api, extraOptions) => {
    store.dispatch(clearMessages())
    let result = await baseQuery(args, api, extraOptions)
    // @ts-ignore
    if (result.data?.error) {
        // @ts-ignore
        store.dispatch(addMessages(result.data?.error.errors))
    }
    return result
}