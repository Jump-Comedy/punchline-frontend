// Import the RTK Query methods from the React-specific entry point
import {createApi} from '@reduxjs/toolkit/query/react'
import {reportingBaseQuery} from "./customBaseQuery";


// Define our single API slice object
export const reportingSlice = createApi({
    // The cache reducer expects to be added at `state.api` (already default - this is optional)
    reducerPath: 'reportingApi',
    baseQuery: reportingBaseQuery,
    // The "endpoints" represent operations and requests for this server
    endpoints: builder => ({
        getRevenueAnalytics: builder.mutation<any, any>({
            query: (payload) => ({
                url: `/analytics/revenue`,
                method: "POST",
                body: payload,
            }),
            transformResponse: (response: { data: any} ) => (response.data),
        }),
        getOrderCount: builder.mutation<any, any>({
            query: (payload) => ({
                url: `/analytics/orders/count`,
                method: "POST",
                body: payload,
            }),
            transformResponse: (response: { data: any} ) => (response.data),
        }),
        getTicketsSoldCount: builder.mutation<any, any>({
            query: (payload) => ({
                url: `/analytics/tickets/sold/count`,
                method: "POST",
                body: payload,
            }),
            transformResponse: (response: { data: any} ) => (response.data),
        }),
        getSubscriberCount: builder.mutation<any, any>({
            query: (payload) => ({
                url: `/analytics/subscribers/count`,
                method: "POST",
                body: payload,
            }),
            transformResponse: (response: { data: any} ) => (response.data),
        }),
        getSubscriptionCities: builder.query<string[], string>({
            query: (accountId) => `/subscriptions/${accountId}/cities`,
            transformResponse: (response: { data: string[] }) => response.data,
        }),
    })
})


// Export the auto-generated hook for the `getPosts` query endpoint
export const {
    useLazyGetSubscriptionCitiesQuery,
    useGetSubscriberCountMutation,
    useGetTicketsSoldCountMutation,
    useGetOrderCountMutation,
    useGetRevenueAnalyticsMutation
} = reportingSlice
