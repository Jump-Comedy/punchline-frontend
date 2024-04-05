// Import the RTK Query methods from the React-specific entry point
import {createApi} from '@reduxjs/toolkit/query/react'
import {adsBaseQuery} from "./customBaseQuery";
import {AdCampaign, AdPlatformAccount, AdPlatformCampaign, MetaCity, ReferenceData} from "../models/models";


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
        getMetaCountries: builder.query<ReferenceData[], void>({
            query: () => `/api/references/meta/countries`,
            transformResponse: (response: {data: ReferenceData[]}) => response.data,
        }),
        getMetaCampaign: builder.query<any, number>({
            query: (ad_platform_campaign_id) => `/api/meta/campaigns/${ad_platform_campaign_id}`,
            transformResponse: (response: {data: any}) => response.data,
        }),
        getMetaAdSet: builder.query<any, {ad_platform_account_id: number, meta_ad_set_id: number}>({
            query: (payload) => `/api/meta/ad-sets/${payload.meta_ad_set_id}?ad_platform_account_id=${payload.ad_platform_account_id}`,
            transformResponse: (response: {data: any}) => response.data,
        }),
        getMetaBudgetTypes: builder.query<ReferenceData[], void>({
            query: () => `/api/references/meta/budget-types`,
            transformResponse: (response: {data: ReferenceData[]}) => response.data,
        }),
        getMetaCampaignObjectives: builder.query<ReferenceData[], void>({
            query: () => `/api/references/meta/campaign-objectives`,
            transformResponse: (response: {data: ReferenceData[]}) => response.data,
        }),
        getCallToActionTypes: builder.query<ReferenceData[], void>({
            query: () => `/api/references/meta/call-to-action-types`,
            transformResponse: (response: {data: ReferenceData[]}) => response.data,
        }),
        getMetaCustomAudiences: builder.query<any[], number>({
            query: (ad_platform_account_id) => `/api/meta/custom-audiences?ad_platform_account_id=${ad_platform_account_id}`,
            transformResponse: (response: {data: any}) => response.data,
        }),
        getMetaAdCreatives: builder.query<any, number>({
            query: (ad_platform_account_id) => `/api/meta/ad-creatives?ad_platform_account_id=${ad_platform_account_id}`,
            transformResponse: (response: {data: any}) => response.data,
        }),
        getMetaPages: builder.query<any, number>({
            query: (ad_platform_account_id) => `/api/meta/pages?ad_platform_account_id=${ad_platform_account_id}`,
            transformResponse: (response: {data: any}) => response.data,
        }),
        getMetaAdPixels: builder.query<any, number>({
            query: (ad_platform_account_id) => `/api/meta/ad-pixels?ad_platform_account_id=${ad_platform_account_id}`,
            transformResponse: (response: {data: any}) => response.data,
        }),
        getMetaCampaignAdSets: builder.query<any, number>({
            query: (ad_platform_campaign_id) => `/api/meta/campaigns/${ad_platform_campaign_id}/ad-sets`,
            transformResponse: (response: {data: any}) => response.data,
        }),
        getMetaAdsInAdSets: builder.query<any, {ad_platform_campaign_id: number, meta_ad_set_id: number}>({
            query: (payload) => `/api/meta/campaigns/${payload.ad_platform_campaign_id}/ad-sets/${payload.meta_ad_set_id}/ads`,
            transformResponse: (response: {data: any}) => response.data,
        }),
        getMetaAdPreview: builder.query<any, {ad_platform_account_id: number, meta_ad_id: number, ad_format: string}>({
            query: (payload) => `/api/meta/ads/${payload.meta_ad_id}/preview?ad_format=${payload.ad_format}&ad_platform_account_id=${payload.ad_platform_account_id}`,
            transformResponse: (response: {data: any}) => response.data,
        }),
        getMetaAdCreativePreview: builder.query<any, {ad_platform_account_id: number, meta_ad_creative_id: number, ad_format: string}>({
            query: (payload) => `/api/meta/ad-creatives/${payload.meta_ad_creative_id}/preview?ad_format=${payload.ad_format}&ad_platform_account_id=${payload.ad_platform_account_id}`,
            transformResponse: (response: {data: any}) => response.data,
        }),
        getMetaObjectStorySpecPreview: builder.mutation<any, any>({
            query: (payload) => ({
                url: `/api/meta/object-story-spec-preview`,
                method: 'POST',
                body: payload
            }),
            transformResponse: (response: {data: any}) => response.data,
        }),
        searchMetaCities: builder.query<MetaCity[], {ad_platform_account_id: number, search_string: string}>({
            query: (payload) => `/api/meta/search/cities?ad_platform_account_id=${payload.ad_platform_account_id}&query=${payload.search_string}`,
            transformResponse: (response: {data: MetaCity[]}) => response.data,
        }),
        searchMetaInterests: builder.query<MetaCity[], {ad_platform_account_id: number, search_string: string}>({
            query: (payload) => `/api/meta/search/interests?ad_platform_account_id=${payload.ad_platform_account_id}&query=${payload.search_string}`,
            transformResponse: (response: {data: MetaCity[]}) => response.data,
        }),
        getAdPlatformAccount: builder.query<AdPlatformAccount, number>({
            query: (id) => `/api/ad-platform-accounts/${id}`,
            transformResponse: (response: {data: AdPlatformAccount}) => response.data,
        }),
        getAdPlatformCampaign: builder.query<AdPlatformCampaign, number>({
            query: (id) => `/api/ad-platform-campaigns/${id}`,
            transformResponse: (response: {data: AdPlatformCampaign}) => response.data,
        }),
        updateMetaAdAccounts: builder.mutation<void, any>({
            query: (payload) => ({
                url: `/api/meta/update-ad-accounts`,
                method: 'POST',
                body: payload
            })
        }),
        createCustomAudience: builder.mutation<any, any>({
            query: (payload) => ({
                url: `/api/meta/custom-audiences`,
                method: 'POST',
                body: payload
            })
        }),
        createMetaAdCreative: builder.mutation<any, any>({
            query: (payload) => ({
                url: `/api/meta/ad-creatives`,
                method: 'POST',
                body: payload
            })
        }),
        createMetaCampaign: builder.mutation<number, any>({
            query: (payload) => ({
                url: `/api/meta/campaigns`,
                method: 'POST',
                body: payload
            }),
            transformResponse: (response: {data: number}) => response.data,
        }),
        createMetaAdSet: builder.mutation<number, any>({
            query: (payload) => ({
                url: `/api/meta/campaigns/${payload.ad_platform_campaign_id}/ad-sets`,
                method: 'POST',
                body: {...payload, ad_platform_campaign_id: undefined}
            }),
            transformResponse: (response: {data: number}) => response.data,
        }),
        createMetaAd: builder.mutation<any, any>({
            query: (payload) => ({
                url: `/api/meta/campaigns/${payload.ad_platform_campaign_id}/ad-sets/${payload.meta_ad_set_id}/ads`,
                method: 'POST',
                body: {meta_ad_creative_id: payload.meta_ad_creative_id}
            }),
            transformResponse: (response: {data: any}) => response.data,
        }),
        deleteAdCreative: builder.mutation<any, {ad_platform_account_id: number, meta_ad_creative_id: number}>({
            query: (payload) => ({
                url: `/api/meta/ad-creatives/${payload.meta_ad_creative_id}?ad_platform_account_id=${payload.ad_platform_account_id}`,
                method: 'DELETE'
            }),
            transformResponse: (response: {data: any}) => response.data,
        }),
        deleteMetaAd: builder.mutation<any, {ad_platform_account_id: number, meta_ad_id: number}>({
            query: (payload) => ({
                url: `/api/meta/ads/${payload.meta_ad_id}?ad_platform_account_id=${payload.ad_platform_account_id}`,
                method: 'DELETE'
            }),
            transformResponse: (response: {data: any}) => response.data,
        }),
    })
})


// Export the auto-generated hook for the `getPosts` query endpoint
export const {
    useGetMetaCampaignQuery,
    useGetMetaAdSetQuery,
    useCreateMetaAdSetMutation,
    useDeleteMetaAdMutation,
    useDeleteAdCreativeMutation,
    useGetMetaObjectStorySpecPreviewMutation,
    useLazyGetMetaAdCreativePreviewQuery,
    useGetCallToActionTypesQuery,
    useLazyGetMetaAdPreviewQuery,
    useCreateMetaAdMutation,
    useLazyGetMetaAdsInAdSetsQuery,
    useGetMetaCampaignAdSetsQuery,
    useGetAdPlatformCampaignQuery,
    useGetMetaCampaignObjectivesQuery,
    useCreateMetaCampaignMutation,
    useLazyGetMetaAdPixelsQuery,
    useCreateMetaAdCreativeMutation,
    useGetMetaPagesQuery,
    useGetMetaAdCreativesQuery,
    useLazyGetMetaAdCreativesQuery,
    useCreateCustomAudienceMutation,
    useLazyGetMetaCustomAudiencesQuery,
    useGetMetaBudgetTypesQuery,
    useLazySearchMetaCitiesQuery,
    useLazySearchMetaInterestsQuery,
    useGetMetaCountriesQuery,
    useLazyGetAdCampaignsQuery,
    useLazyGetAdPlatformAccountsQuery,
    useUpdateMetaAdAccountsMutation,
} = adsSlice
