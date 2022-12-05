// Import the RTK Query methods from the React-specific entry point
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import {Currency, VenueArrangement} from "../models/models";
import {Product} from "@medusajs/medusa";

// Define our single API slice object
export const apiSlice = createApi({
    // The cache reducer expects to be added at `state.api` (already default - this is optional)
    reducerPath: 'api',
    tagTypes: ['Venue'],
    // All of our requests will have URLs starting with '/fakeApi'
    baseQuery: fetchBaseQuery({
        baseUrl: process.env.NEXT_PUBLIC_MEDUSA_BASE_URL as string,
        prepareHeaders: (headers, { getState, endpoint }) => {
            headers.set('Authorization', `Bearer mytoken`) // TODO
            return headers
        },
        credentials: 'include', // This allows server to set cookies
    }),
    // The "endpoints" represent operations and requests for this server
    endpoints: builder => ({
        getCurrencies: builder.query<Currency[], void>({
            query: () => '/admin/currencies',
            transformResponse: (response: { currencies: any }) => response.currencies,

        }),
        getVenueArrangements: builder.query<VenueArrangement[], void>({
            query: () => '/venue-arrangement',
            providesTags: ['Venue']
        }),
        getProducts: builder.query<Product[], void>({
            query: () => '/store/products',
            transformResponse: (response: { products: any }) => response.products,
        }),
        addVenue: builder.mutation({
            query: venueInfo => ({
                url: '/create-venue',
                method: 'POST',
                body: venueInfo
            }),
            invalidatesTags: ['Venue']
        }),
        addEvent: builder.mutation({
            query: eventInfo => ({
                url: '/create-event',
                method: 'POST',
                body: eventInfo
            }),
        }),

    })
})

// Export the auto-generated hook for the `getPosts` query endpoint
export const { useGetCurrenciesQuery, useGetVenueArrangementsQuery, useAddVenueMutation, useAddEventMutation, useGetProductsQuery } = apiSlice