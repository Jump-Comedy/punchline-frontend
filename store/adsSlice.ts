// Import the RTK Query methods from the React-specific entry point
import {createApi} from '@reduxjs/toolkit/query/react'
import {adsBaseQuery} from "./customBaseQuery";
import {AdCampaign, AdPlatformAccount, ReferenceData} from "../models/models";


// Define our single API slice object
export const adsSlice = createApi({
    // The cache reducer expects to be added at `state.api` (already default - this is optional)
    reducerPath: 'adsApi',
    baseQuery: adsBaseQuery,
    // The "endpoints" represent operations and requests for this server
    endpoints: builder => ({
        getAdPlatformAccounts: builder.query<AdPlatformAccount[], string>({
            query: (accountId) => `/api/accounts/${accountId}/ad-platform-accounts`,
            transformResponse: (response: {data: AdPlatformAccount[]}) => response.data,
        }),
        getAdCampaigns: builder.query<AdCampaign[], string>({
            query: (accountId) => `/api/accounts/${accountId}/ad-campaigns`,
            transformResponse: (response: {data: AdCampaign[]}) => response.data,
        }),
        getMetaCampaignObjectives: builder.query<ReferenceData[], void>({
            query: () => `/api/references/meta/campaign-objectives`,
            transformResponse: (response: {data: ReferenceData[]}) => response.data,
        })
    })
})


// Export the auto-generated hook for the `getPosts` query endpoint
export const {
    useLazyGetAdCampaignsQuery,
    useGetMetaCampaignObjectivesQuery,
    useLazyGetAdPlatformAccountsQuery
} = adsSlice
