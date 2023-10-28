// Import the RTK Query methods from the React-specific entry point
import {createApi} from '@reduxjs/toolkit/query/react'
import {
    Account,
    AccountLink,
    AccountPrivilege,
    AuthError,
    BatchJobLog,
    Campaign,
    City,
    ContentBlock,
    Contest,
    ContestEntry,
    ContestGameWinner,
    Country,
    Currency,
    Customer,
    CustomImage,
    DiscountEmailAction,
    DraftOrderInvite,
    EmailContent,
    Feedback,
    Game,
    MailingList,
    NotificationType,
    PaginatedList,
    PaginationContext,
    Participant,
    ParticipantUser,
    PaymentAccount,
    PaymentDestination,
    Permission,
    PosLocation,
    PosStatus,
    Product,
    ProductCategory,
    ProductPaymentInfo,
    ProductSaleNotificationSubscription,
    Province,
    ReferralFeeAmounts,
    ReferralTransaction,
    ReferredAccountTotal,
    Review,
    SeatAllocation,
    SeatingChart,
    Subscription,
    Template,
    Ticket,
    TicketGroup,
    User,
    Venue,
    VenueArrangement,
    VenueNotificationSubscription
} from "../models/models";
import {
    BatchJob,
    Cart,
    Discount,
    Order,
    ProductVariant,
    Region,
    Return,
    StoreCustomersRes,
    StorePostCustomersReq
} from "@medusajs/medusa";
import {baseQueryWithReauth} from "./customBaseQuery";
import {PaginationInput} from "../hooks/pagination";
import {productTransformer} from "../transformers/getProduct";
import {CreateAccountValues} from "../components/resume-stripe-payment-account-button";
import {EventValues} from "../components/forms/event-form-fields";
import {VenueValues} from "../components/forms/venue-form-fields";
import {UnknownCountInput, UnknownCountList} from "../hooks/unknown-count-list";
import {JoinTicketGroupValues} from "../app/store/join-group/[ticketGroupId]/page";
import {CityValues} from "../components/city-form-fields";
import {FindOrderValues} from "../app/admin/(default)/analytics/orders/find/page";
import {CreateLinkValues} from "../app/admin/(default)/events/[productId]/draft-orders/page";
import {CreateDraftOrderValues} from "../app/store/claim-tickets/[code]/page";
import {GetSingleReviewValues, ReviewValues} from "../components/rating";
import {CampaignValues} from "../components/campaign-form-fields";
import {MailingListSubscriberValues} from "../components/mailing-list-sign-up";
import {ContentBlockValues} from "../components/content-block-form-fields";
import {ProductNotificationValues} from "../components/product-notification-form-fields";
import {ContestValues} from "../components/contest-form-fields";
import {ContestFormValues} from "../components/contest";
import {TemplateValues} from "../components/template-form-fields";
import {ReserveSeatValues} from "../components/seat-selector";
import {BlockSeatsValues, SeatPricesValues} from "../components/variant-seating-manager";
import {GiftCardValues} from "../components/gift-card-form-fields";
import {additionalStoreProductsRelations} from "../utils/get-products-by-region";
import {DiscountEmailActionValues} from "../components/discount-email-action-form-fields";
import {AccountPrivilegeValues} from "../components/account-privilege-form-fields";
import {NotifyWhenProductAvailableValues} from "../components/notify-when-product-available-form";


// Define our single API slice object
export const apiSlice = createApi({
    // The cache reducer expects to be added at `state.api` (already default - this is optional)
    reducerPath: 'api',
    tagTypes: ['Venue', 'Products', 'Product', 'GiftCards'],
    // All of our requests will have URLs starting with '/fakeApi'
    baseQuery: baseQueryWithReauth,
    // The "endpoints" represent operations and requests for this server
    endpoints: builder => ({
        addAdminUser: builder.mutation<User, {email: string}>({
            query: (payload) => ({
                url: `/admin/c/users`,
                method: 'POST',
                body: payload
            })
        }),
        updateAdminUser: builder.mutation<User, {id: string}>({
            query: (payload) => ({
                url: `/admin/c/users`,
                method: 'PUT',
                body: payload
            })
        }),
        getUser: builder.query<User, string>({
            query: (id) => `/admin/c/users/${id}`,
        }),
        getCustomerUser: builder.query<Customer | AuthError, void>({
            query: () => `/store/c/auth`,
            transformResponse: (response: any) => (response.customer ? response.customer as Customer : response as AuthError),
        }),
        getAdminUser: builder.query<User | undefined | AuthError, void>({
            query: () => `/admin/auth`,
            transformResponse: (response: { user: User | undefined | AuthError}) => (response.user),
        }),
        logoutAdminUser: builder.mutation<void, void>({
            query: () => ({
                url: `/admin/auth`,
                method: 'DELETE'
            })
        }),
        logoutCustomer: builder.mutation<void, void>({
            query: () => ({
                url: `/store/auth`,
                method: 'DELETE'
            })
        }),
        getAdminUsers: builder.query<User[], void>({
            query: () => `/admin/users`,
            transformResponse: (response: { users: [] } ) => (response.users),
        }),
        getOrdersForLoggedInAdminUser: builder.query<PaginatedList<Order>, PaginationInput & {accountId: string}>({
            query: (input) => ({
                url: `/admin/c/orders/current-user`,
                params: input
            }),
            transformResponse: (response: { items: [] } & PaginationContext ) => ({
                ...response,
                items: response.items,
                }),
        }),
        getOrdersByCustomerId: builder.query<PaginatedList<Order>, {input: PaginationInput, customerId: string}>({
            query: (obj) => `/admin/c/public/orders-by-customer?customerId=${obj.customerId}&limit=${obj.input.limit}&offset=${obj.input.offset}`
        }),
        getCustomerOrders: builder.query<PaginatedList<Order>, {input: PaginationInput}>({
            query: (obj) => `/store/c/customer/orders?limit=${obj.input.limit}&offset=${obj.input.offset}`
        }),
        getCustomers: builder.query<PaginatedList<Customer>, PaginationInput>({
            query: (input) => `/admin/c/customers/current-user?limit=${input.limit}&offset=${input.offset}`,
            transformResponse: (response: { items: [] } & PaginationContext ) => ({
                ...response,
                items: response.items
            }),
        }),
        getProductSalesSummary: builder.query<PaginatedList<any>, PaginationInput & {accountId: string}>({
            query: (input) => `/admin/analytics/product/sales/summary?accountId=${input.accountId}&limit=${input.limit}&offset=${input.offset}`,
        }),
        getCurrencies: builder.query<Currency[], void>({
            query: () => '/admin/currencies',
            transformResponse: (response: { currencies: any }) => response.currencies,

        }),
        getVenueArrangements: builder.query<VenueArrangement[], void>({
            query: () => '/store/venue-arrangement',
            providesTags: ['Venue']
        }),
        getVenues: builder.query<Venue[], void>({
            query: () => '/admin/c/venues',
        }),
        getTickets: builder.query<Ticket[], {productId?: string, variantId?: string}>({
            query: (params) => ({url: `/admin/tickets`, params}),
            transformResponse: (response: any) => response,
        }),
        checkInTicket: builder.mutation<{ticket: Ticket, status: string}, {ticketId: string, scannedDeviceId: string | undefined}>({
            query: ( payload) => ({
                url: `/admin/tickets/${payload.ticketId}/check-in`,
                method: 'POST',
                body: {scannedDeviceId: payload.scannedDeviceId}
            }),
            invalidatesTags: ['Product', 'Products']
        }),
        getProductsToManage: builder.query<PaginatedList<Product>, PaginationInput & {accountId: string}>({
            query: (input) => ({
                    url: '/admin/events',
                    params: input
                })
        }),
        getProduct: builder.query<Product, string>({
            query: (productId) => `/admin/c/products/${productId}?c=${Math.random()}`,
            providesTags: ['Product'],
            transformResponse: productTransformer,
        }),
        deleteProduct: builder.mutation({
            query: productId => ({
                url: `/admin/products/${productId}`,
                method: 'DELETE'
            }),
            invalidatesTags: ['Products']
        }),
        getProductVariant: builder.query<ProductVariant, string>({
            query: (productVariantId) => `/store/variants/${productVariantId}`,
            transformResponse: (response: {variant: ProductVariant}) => response.variant,
        }),
        getOrderByCartId: builder.query<Order, string>({
            query: (cartId) => `/store/c/orders/cart/${cartId}`,
            transformResponse: (response: { order: Order }) => response.order,
        }),
        getOrderDetail: builder.query<Order, string>({
            query: (orderId) => `/store/c/customer/orders/${orderId}`,
            transformResponse: (response: { order: Order }) => response.order,
        }),
        getVenue: builder.query<Venue, string>({
            query: (venueId) => `/store/venue/${venueId}`,
        }),
        addVenue: builder.mutation({
            query: venueInfo => ({
                url: '/admin/c/venues',
                method: 'POST',
                body: venueInfo
            }),
            invalidatesTags: ['Venue']
        }),
        updateVenue: builder.mutation<Venue, VenueValues>({
            query: venueValues => ({
                url: `/admin/c/venues/${venueValues.id}`,
                method: 'POST',
                body: venueValues
            }),
            invalidatesTags: ['Venue']
        }),
        addEvent: builder.mutation<Product, EventValues>({
            query: eventInfo => ({
                url: '/store/event',
                method: 'POST',
                body: eventInfo
            }),
            invalidatesTags: ['Product', 'Products']
        }),
        updateEvent: builder.mutation({
            query: ( {productId, product}) => ({
                url: `/admin/c/products/${productId}`,
                method: 'PUT',
                body: product
            }),
            invalidatesTags: ['Product', 'Products']
        }),
        getPaymentAccount: builder.query<PaymentAccount, void>({
            query: () => `/admin/c/stripe/payment-account`,
        }),
        getAccountLinks: builder.query<AccountLink, CreateAccountValues>({
            query: ( payload ) => ({
                url: `/admin/c/stripe/account-links`,
                method: 'POST',
                body: payload
            }),
        }),
        savePaymentAccount: builder.mutation({
            query: ( paymentAccount: PaymentAccount) => ({
                url: `/admin/c/stripe/payment-account`,
                method: 'POST',
                body: paymentAccount
            }),
        }),
        createTransfer: builder.mutation({
            query: (payload) => ({
                url: `/admin/c/stripe/transfer`,
                method: 'POST',
                body: payload
            }),
        }),
        resetConnectedAccount: builder.mutation({
            query: (payload) => ({
                url: `/admin/c/reset-connected-account`,
                method: 'POST',
                body: payload
            }),
        }),
        resetCustomerStripe: builder.mutation({
            query: (payload) => ({
                url: `/admin/c/customers/reset-stripe`,
                method: 'POST',
                body: payload
            }),
        }),
        getPaymentInfoByProductId: builder.query<ProductPaymentInfo, string>({
            query: (productId) => `/admin/c/stripe/product/${productId}`,
        }),
        cashOut: builder.mutation({
            query: (payload) => ({
                url: `/admin/c/stripe/cash-out/product`,
                method: 'POST',
                body: payload
            }),
        }),
        getParticipants: builder.query<Participant[], void>({
            query: () => `/admin/c/participant`,
        }),
        createParticipant: builder.mutation({
            query: (payload) => ({
                url: `/admin/c/participant`,
                method: 'POST',
                body: payload
            }),
        }),
        updateParticipant: builder.mutation({
            query: (payload) => ({
                url: `/admin/c/participant/${payload.id}`,
                method: 'POST',
                body: payload
            }),
        }),
        getParticipant: builder.query<Participant, string>({
            query: (id) => `/admin/c/participant/${id}`,
        }),
        getParticipantUser: builder.query<ParticipantUser, void>({
            query: () => `/admin/c/participant-user`,
        }),
        createTipPaymentIntent: builder.mutation({
            query: (payload) => ({
                url: `/admin/c/stripe/tip/create-payment-intent`,
                method: 'POST',
                body: payload
            }),
        }),
        cancelTipPaymentIntent: builder.mutation({
            query: (payload) => ({
                url: `/admin/c/stripe/tip/cancel-payment-intent`,
                method: 'POST',
                body: payload
            }),
        }),
        getCountries: builder.query<Country[], void>({
            query: (id) => `/admin/mct/reference/countries`,
        }),
        getProvinces: builder.query<Province[], void>({
            query: (id) => `/admin/mct/reference/provinces`,
        }),
        getTransfersForConnectedAccount: builder.query<UnknownCountList<any>, UnknownCountInput & any>({
            query: (input) => `/admin/c/stripe/transfer/${input.paymentDestinationId}` + (input.offset ? `?offset=${input.offset}` : ''),
        }),
        sendEmailByProductVariant: builder.mutation({
            query: (payload) => ({
                url: `/admin/c/email/send-by-product-variant`,
                method: 'POST',
                body: payload
            }),
        }),
        refundOrderItems: builder.mutation({
            query: (payload) => ({
                url: `/admin/orders/${payload.orderId}/claims`,
                method: 'POST',
                body: {
                    type: 'refund',
                    refund_amount: payload.refundAmount,
                    claim_items: payload.claimItems
                }
            }),
        }),
        returnOrderItems: builder.mutation({
            query: (payload) => ({
                url: `/admin/orders/${payload.orderId}/return`,
                method: 'POST',
                body: {
                    receive_now: true,
                    items: payload.returnItems,
                    no_notification: payload.no_notification ? payload.no_notification : undefined
                }
            }),
        }),
        getEmailCountByVariantId: builder.query<any, string>({
            query: (variantId) => `/admin/mct/get-email-count/${variantId}`,
        }),
        getRegions: builder.query<Region[], void>({
            query: () => `/store/regions`,
            transformResponse: (response: {regions: Region[]}) => (response.regions),
        }),
        followVenue: builder.mutation({
            query: (venueId) => ({
                url: `/store/c/follow/venue`,
                method: 'POST',
                body: {
                    venueId
                }
            }),
        }),
        unfollowVenue: builder.mutation({
            query: (venueId) => ({
                url: `/store/c/unfollow/venue`,
                method: 'POST',
                body: {
                    venueId
                }
            }),
        }),
        getVenueNotificationSettings: builder.query<VenueNotificationSubscription[], void>({
            query: () => `/store/c/customer/settings/notification/venue`,
        }),
        getVenueNotificationTypes: builder.query<NotificationType[], void>({
                query: () => `/store/c/notification-types/venue`,
        }),
        updateVenueSubscription: builder.mutation({
            query: (payload) => ({
                url: `/store/c/customer/settings/notification/venue/${payload.venueId}`,
                method: 'POST',
                body: {
                    notificationTypeId: payload.notificationTypeId,
                    subscribed: payload.subscribed
                }
            }),
        }),
        getAccounts: builder.query<Account[], void>({
            query: () => `/admin/c/accounts`,
        }),
        getTimezones: builder.query<string[], void>({
            query: () => `/admin/mct/reference/timezones`,
        }),
        getOrdersByProductId: builder.query<Order[], string>({
            query: (productId) => `/admin/c/orders?productId=${productId}`,
        }),
        getDiscountsByProductId: builder.query<Discount[], string>({
            query: (productId) => `/admin/c/events/${productId}/discounts`,
        }),
        addDiscountByProductId: builder.mutation({
            query: (payload) => ({
                url: `/admin/discounts`,
                method: 'POST',
                body: payload
            }),
        }),
        deleteDiscount: builder.mutation({
            query: (discountId) => ({
                url: `/admin/discounts/${discountId}`,
                method: 'DELETE'
            }),
        }),
        updateDiscount: builder.mutation({
            query: (payload) => ({
                url: `/admin/discounts/${payload.discountId}`,
                method: 'POST',
                body: payload.body
            }),
        }),
        getDiscount: builder.query<Discount, string>({
            query: (discountId) => `/admin/discounts/${discountId}`,
            transformResponse: (response: { discount: Discount }) => (response.discount),
        }),
        getProductCategoriesForUser: builder.query<ProductCategory[], {topLevel: boolean}>({
                query: (query= {topLevel: false}) => `/admin/c/product-categories?topLevel=${query.topLevel}`,
        }),
        getProductCategoriesForAccount: builder.query<ProductCategory[], string>({
            query: (accountId) => `/admin/c/product-categories?accountId=${accountId}`,
        }),
        getAccount: builder.query<Account, string>({
            query: (accountId) => `/admin/c/accounts/${accountId}`,
        }),
        updateAccount: builder.mutation({
            query: (payload) => ({
                url: `/admin/c/accounts/${payload.accountId}`,
                method: 'POST',
                body: {...payload}
            }),
        }),
        updateAccountV2: builder.mutation({
            query: (payload) => ({
                url: `/admin/c/v2/accounts/${payload.accountId}`,
                method: 'POST',
                body: {...payload}
            }),
        }),
        addAccount: builder.mutation({
            query: (payload) => ({
                url: `/admin/c/accounts`,
                method: 'POST',
                body: {...payload, params: undefined},
                params: payload.params
            }),
        }),
        getProductCategory: builder.query<ProductCategory, string>({
            query: (productCategoryId) => `/admin/product-categories/${productCategoryId}`,
            transformResponse: (response: { product_category: ProductCategory } ) => (response.product_category),

        }),
        addProductCategory: builder.mutation({
            query: (payload) => ({
                url: `/admin/product-categories`,
                method: 'POST',
                body: {...payload}
            }),
            transformResponse: (response: { product_category: ProductCategory } ) => (response.product_category),
        }),
        updateProductCategory: builder.mutation({
            query: (payload) => ({
                url: `/admin/product-categories/${payload.productCategoryId}`,
                method: 'POST',
                body: {name: payload.name, handle: payload.handle}
            }),
            transformResponse: (response: { product_category: ProductCategory } ) => (response.product_category),
        }),
        spoofUser: builder.mutation({
            query: (userId) => ({
                url: `/admin/c/users/spoof`,
                method: 'POST',
                body: {spoofedUserId: userId}
            })
        }),
        deleteSpoofedUser: builder.mutation({
            query: () => ({
                url: `/admin/c/users/spoof`,
                method: 'DELETE'
            })
        }),
        getProductDetail: builder.query<Product, {productId: string, regionId: string}>({
            query: (params) => `/store/products/${params.productId}?region_id=${params.regionId}&expand=${additionalStoreProductsRelations.join(",")}`,
            transformResponse: (response: {product: Product}) => productTransformer(response.product)
        }),
        getPaymentAccounts: builder.query<User, void>({
            query: () => `/admin/mct/payment-accounts`,
        }),
        getAllAccounts: builder.query<Account[], void>({
            query: () => `/admin/c/accounts/all`,
            transformResponse: (response: {data: Account[]}) => response.data

        }),
        getAccountLinksNew: builder.mutation<AccountLink, CreateAccountValues>({
            query: (payload) => ({
                url: `/admin/mct/payment-accounts/${payload.accountId}/account-links`,
                method: 'POST',
                body: payload
            })
        }),
        enablePaymentDestination: builder.mutation<PaymentDestination, string>({
            query: (paymentDestinationId) => ({
                url: `/admin/mct/payment-destination/${paymentDestinationId}`,
                method: 'POST',
            })
        }),
        deletePaymentDestination: builder.mutation<PaymentDestination, string>({
            query: (paymentDestinationId) => ({
                url: `/admin/mct/payment-destination/${paymentDestinationId}`,
                method: 'DELETE',
            })
        }),
        markAsTippingPaymentDestination: builder.mutation<PaymentDestination, string>({
            query: (paymentDestinationId) => ({
                url: `/admin/mct/payment-destination/${paymentDestinationId}/tipping`,
                method: 'POST',
            })
        }),
        getProductReferrers: builder.query<any, string>({
            query: (productId) => `/admin/analytics/google/products/${productId}/referrers`,
        }),
        cloneEvent: builder.mutation<Product, string>({
            query: (productId) => ({
                url: `/admin/event/${productId}/clone`,
                method: 'POST',
            })
        }),
        inviteParticipant: builder.mutation<Participant, {participantName: string, participantEmail: string}>({
            query: (payload) => ({
                url: `/admin/c/participant/invite`,
                method: 'POST',
                body: payload
            })
        }),
        getTicketGroup: builder.query<TicketGroup, string>({
            query: (id) => `/store/ticket-group/${id}`,
        }),
        joinTicketGroup: builder.mutation<any, JoinTicketGroupValues>({
            query: (payload) => ({
                url: `/store/ticket-group/${payload.ticketGroupId}/join`,
                method: 'POST',
                body: payload
            })
        }),
        getTicketsForVariant: builder.query<any, string>({
            query: (variantId) => `/admin/c/product-variant/${variantId}/tickets`,
        }),
        getCities: builder.query<City[], void>({
            query: () => `/store/cities`,
        }),
        getCity: builder.query<City, string>({
            query: (id) => `/store/cities/${id}`,
        }),
        addCity: builder.mutation<City, CityValues>({
            query: (payload) => ({
                url: `/admin/cities`,
                method: 'POST',
                body: payload
            })
        }),
        updateCity: builder.mutation<City, CityValues>({
            query: (payload) => ({
                url: `/admin/cities/${payload.id}`,
                method: 'POST',
                body: payload
            })
        }),
        getAbandonedCarts: builder.query<Cart[], void>({
            query: () => `/admin/c/carts/abandoned`,
        }),
        getAbandonedCartEmail: builder.query<EmailContent, string>({
            query: (cartId) => `/admin/c/carts/abandoned/${cartId}/email`,
        }),
        sendAbandonedCartEmail: builder.mutation<{status: string}, EmailContent & {cartId: string}>({
            query: (payload) => ({
                url: `/admin/c/carts/abandoned/${payload.cartId}/email`,
                method: 'POST',
                body: {subject: payload.subject, body: payload.body}
            })
        }),
        getPublicProductSalesSummary: builder.query<any, string>({
            query: (encryptedProductId) => `/store/analytics/product/${encryptedProductId}/summary`,
        }),
        getSingleProductSalesSummary: builder.query<any, string>({
            query: (productId) => `/admin/c/products/${productId}/sales-summary`,
            transformResponse: (response: {data: any[]}) => response.data,
        }),
        encryptString: builder.query<{value: string}, string>({
            query: (str) => `/admin/encrypt/${str}`,
        }),
        findOrders: builder.query<PaginatedList<Order>, FindOrderValues>({
            query: (values) =>  { return { url: `/admin/c/orders/find`, params: values } },
        }),
        addProductCategoryToAccount: builder.mutation<ProductCategory, {name: string, accountId: string, handle: string}>({
            query: (payload) => ({
                url: `/admin/c/product-categories`,
                method: 'POST',
                body: payload
            })
        }),
        createDraftOrderInvite: builder.mutation<{code: string}, CreateLinkValues>({
            query: (payload) => ({
                url: `/admin/c/draft-order-invite`,
                method: 'POST',
                body: payload
            })
        }),
        getDraftOrderInviteVariants: builder.query<{variants: ProductVariant[], defaultTicketsPerShowPerEmail: number | undefined}, string>({
            query: (code) =>  { return { url: `/store/c/draft-order-invite/${code}`} },
        }),
        createDraftOrder: builder.mutation<any, CreateDraftOrderValues>({
            query: (payload) => ({
                url: `/store/c/draft-order`,
                method: 'POST',
                body: payload
            })
        }),
        getDraftOrderInvites: builder.query<DraftOrderInvite[], string>({
            query: (productId) =>  { return { url: `/admin/c/draft-order-invite/${productId}`} },
        }),
        createCustomer: builder.mutation<StoreCustomersRes, StorePostCustomersReq>({
            query: (payload) => ({
                url: `/store/customers`,
                method: 'POST',
                body: payload
            })
        }),
        getReturns: builder.query<PaginatedList<Return>, string>({
            query: (status) => `/admin/c/returns?status=${status}`
        }),
        getReviews: builder.query<PaginatedList<Review>, any>({
            query: (params) => ( {url: `/store/c/reviews`, params} )
        }),
        getReviewsByUser: builder.query<PaginatedList<Review>, void>({
            query: () => ( {url: `/admin/c/reviews`} )
        }),
        getCustomerReviews: builder.query<PaginatedList<Review>, void>({
            query: () => ( `/store/c/customer/reviews`)
        }),
        postReview: builder.mutation<Review, ReviewValues>({
            query: (payload) => ({
                url: `/store/c/reviews`,
                method: 'POST',
                body: payload
            })
        }),
        getSingleReview: builder.mutation<Review, GetSingleReviewValues>({
            query: (payload) => ({
                url: `/store/c/reviews/single`,
                method: 'POST',
                body: payload
            })
        }),
        getCampaigns: builder.query<PaginatedList<Campaign>, void>({
            query: () => ( {url: `/admin/mailing-list/api/campaigns`, params: cacheBusterQueryParams()})
        }),

        getCampaign: builder.query<Campaign, string>({
            query: (campaignId) => ( {url: `/admin/mailing-list/api/campaigns/${campaignId}`, params: cacheBusterQueryParams()})
        }),

        createCampaign: builder.mutation<Campaign, CampaignValues>({
            query: (payload) => ({
                url: `/admin/mailing-list/api/campaigns`,
                method: 'POST',
                body: payload
            })
        }),
        updateCampaign: builder.mutation<Campaign, CampaignValues>({
            query: (payload) => ({
                url: `/admin/mailing-list/api/campaigns/${payload.id}`,
                method: 'POST',
                body: payload
            })
        }),
        updateCampaignEmailContent: builder.mutation<Campaign, {id: string, body: string, editorContent: string}>({
            query: (payload) => ({
                url: `/admin/mailing-list/api/campaign-email-content`,
                method: 'POST',
                body: payload
            })
        }),
        getMailingLists: builder.mutation<MailingList[], string>({
            query: (accountId) => ({
                url: `/admin/mailing-list/api/lists/account`,
                method: 'POST',
                body: {accountId}
            })
        }),
        createMailingList: builder.mutation<MailingList, {name: string, accountId: string}>({
            query: (payload) => ({
                url: `/admin/mailing-list/api/lists`,
                method: 'POST',
                body: payload
            })
        }),
        updateCampaignStatus: builder.mutation<Campaign, {id: string, status: string}>({
            query: (payload) => ({
                url: `/admin/mailing-list/api/campaigns/${payload.id}/status`,
                method: 'PUT',
                body: {status: payload.status}
            })
        }),
        addSubscriberToMailingList: builder.mutation<void, MailingListSubscriberValues>({
            query: (payload) => ({
                url: `/store/mailing-list/api/subscribers`,
                method: 'POST',
                body: payload
            })
        }),
        importSubscribersIntoList: builder.mutation<BatchJob, any>({
            query: (payload) => ({
                url: `/admin/mailing-list/api/import/subscribers`,
                method: 'POST',
                body: payload,
            }),
            transformResponse: (response: {data: BatchJob}) => response.data
        }),

        getListSubscribers: builder.query<PaginatedList<Subscription>, {listId: string} & PaginationInput>({
            query: (payload) => ( {url: `/admin/mailing-list/api/subscribers/list/${payload.listId}`, params: {offset: payload.offset, limit: payload.limit} }),
        }),
        createFeedback: builder.mutation<Feedback, Feedback>({
            query: (payload) => ({
                url: `/admin/c/feedback`,
                method: 'POST',
                body: payload,
            })
        }),
        getSite: builder.query<any, string>({
            query: (id) => ( {url: `/store/c/sites/${id}`}),
        }),
        getContentBlocksForProduct: builder.query<ContentBlock[], string>({
            query: (productId) => ( {url: `/admin/c/cms/content-blocks/product/${productId}`}),
            transformResponse: (response: {data: ContentBlock[]}) => response.data,
        }),
        createContentBlockForProduct: builder.mutation<ContentBlock, ContentBlockValues>({
            query: (payload) => ({
                url: `/admin/c/cms/content-blocks/product/${payload.productId}`,
                method: 'POST',
                body: payload,
                transformResponse: (response: {data: ContentBlock}) => response.data,
            })
        }),
        updateContentBlock: builder.mutation<ContentBlock, ContentBlockValues>({
            query: (payload) => ({
                url: `/admin/c/cms/content-blocks/${payload.id}`,
                method: 'PUT',
                body: payload,
                transformResponse: (response: {data: ContentBlock}) => response.data,
            })
        }),
        getContentBlock: builder.mutation<ContentBlock, string>({
            query: (id) => ( {url: `/admin/c/cms/content-blocks/${id}`}),
            transformResponse: (response: {data: ContentBlock}) => response.data,
        }),
        deleteContentBlock: builder.mutation<void, string>({
            query: (id) => ( {
                url: `/admin/c/cms/content-blocks/${id}`,
                method: 'DELETE'
            })
        }),
        getProductSaleNotificationSubscriptions: builder.query<ProductSaleNotificationSubscription[], string>({
            query: (productId) => ( {url: `/admin/c/notification-subscription/product-sale`, params: {productId}}),
            transformResponse: (response: {data: ProductSaleNotificationSubscription[]}) => response.data,
        }),
        createProductSaleNotification: builder.mutation<ProductSaleNotificationSubscription, ProductNotificationValues>({
            query: (payload) => ({
                url: `/admin/c/notification-subscription/product-sale/${payload.productId}`,
                method: 'POST',
                body: payload,
                transformResponse: (response: {data: ProductSaleNotificationSubscription}) => response.data,
            })
        }),
        deleteNotificationSubscription: builder.mutation<void, string>({
            query: (id) => ({
                url: `/admin/c/notification-subscription/${id}`,
                method: 'DELETE'
            })
        }),
        getGames: builder.query<Game[], void>({
            query: () => ( {url: `/admin/c/games`}),
            transformResponse: (response: {data: Game[]}) => response.data,
        }),
        createContest: builder.mutation<Contest, ContestValues>({
            query: (payload) => ({
                url: `/admin/c/contests`,
                method: 'POST',
                body: payload,
                transformResponse: (response: {data: Contest}) => response.data,
            })
        }),
        updateContest: builder.mutation<Contest, ContestValues>({
            query: (payload) => ({
                url: `/admin/c/contests/${payload.id}`,
                method: 'PUT',
                body: payload,
                transformResponse: (response: {data: Contest}) => response.data,
            })
        }),
        getContests: builder.query<Contest[], void>({
            query: () => ( {url: `/admin/c/contests`}),
            transformResponse: (response: {data: Contest[]}) => response.data,
        }),
        getContest: builder.query<Contest, string>({
            query: (id) => ( {url: `/store/c/contests/${id}`}),
            transformResponse: (response: {data: Contest}) => response.data,
        }),
        createContestEntry: builder.mutation<ContestEntry, ContestFormValues>({
            query: (payload) => ({
                url: `/store/c/contests/${payload.id}/contest-entry`,
                method: 'POST',
                body: payload,
            }),
            transformResponse: (response: {data: ContestEntry}) => response.data,
        }),
        completeContestEntry: builder.mutation<ContestGameWinner, {contestEntryId: string, gameId: string}>({
            query: (payload) => ({
                url: `/store/c/contest-entry/${payload.contestEntryId}/complete`,
                method: 'POST',
                body: {gameId: payload.gameId},
            }),
            transformResponse: (response: {data: ContestGameWinner}) => response.data,
        }),
        getContestEntries: builder.query<ContestEntry[], string>({
            query: (id) => ( {url: `/admin/c/contests/${id}/entries`}),
            transformResponse: (response: {data: ContestEntry[]}) => response.data,
        }),
        getContestWinners: builder.query<ContestGameWinner[], string>({
            query: (id) => ( {url: `/admin/c/contests/${id}/winners`}),
            transformResponse: (response: {data: ContestGameWinner[]}) => response.data,
        }),
        getTemplate: builder.query<Template, string>({
            query: (id) => ( {url: `/admin/c/templates/${id}`}),
            transformResponse: (response: {data: Template}) => response.data,
        }),
        parseTemplate: builder.mutation<string, any>({
            query: (payload) => ({
                url: `/admin/c/templates/${payload.id}/replace-vars`,
                method: 'POST',
                body: payload,
            }),
            transformResponse: (response: {data: string}) => response.data,
        }),
        sendHtmlEmail: builder.mutation<void, {subject: string, email: string, content: string}>({
            query: (payload) => ({
                url: `/admin/c/email`,
                method: 'POST',
                body: payload,
            })
        }),
        getTemplates: builder.query<Template[], {type: string, accountId: string}>({
            query: (params) => ( {url: `/admin/c/templates`, params}),
            transformResponse: (response: {data: Template[]}) => response.data,
        }),
        createTemplate: builder.mutation<Template, TemplateValues>({
            query: (payload) => ({
                url: `/admin/c/templates`,
                method: 'POST',
                body: payload
            }),
            transformResponse: (response: {data: Template}) => response.data,
        }),
        updateTemplate: builder.mutation<Template, TemplateValues>({
            query: (payload) => ({
                url: `/admin/c/templates/${payload.id}`,
                method: 'PUT',
                body: payload
            }),
            transformResponse: (response: {data: Template}) => response.data,
        }),
        deleteTemplate: builder.mutation<void, string>({
            query: (id) => ({
                url: `/admin/c/templates/${id}`,
                method: 'DELETE'
            })
        }),
        downloadPdfByOrderId: builder.mutation<string, string>({
            query(orderId) {
                return {
                    url: `/store/c/customer/order/${orderId}/download-tickets`,
                    method: "POST",
                    responseHandler: async (response) => window.URL.createObjectURL(await response.blob()),
                    cache: "no-cache",
                };
            },
        }),
        publicDownloadPdfByOrderId: builder.mutation<string, string>({
            query(orderId) {
                return {
                    url: `/store/c/order/${orderId}/download-tickets`,
                    method: "POST",
                    responseHandler: async (response) => window.URL.createObjectURL(await response.blob()),
                    cache: "no-cache",
                };
            },
        }),
        uploadSingleImage: builder.mutation({
            query: (payload) => ({
                url: "/admin/images",
                method: "POST",
                body: payload,
                formData: true
            }),
        }),
        getImages: builder.query<CustomImage[], void>({
            query: (type) => ( {url: `/admin/images`}),
            transformResponse: (response: {data: CustomImage[]}) => response.data,
        }),
        getMailingList: builder.query<MailingList, string>({
            query: (id) => ( {url: `/store/mailing-list/api/lists/${id}`}),
            transformResponse: (response: {data: MailingList}) => response.data,
        }),
        updateAccountSettings: builder.mutation({
            query: (payload) => ({
                url: `/admin/c/accounts/${payload.id}/settings`,
                method: "POST",
                body: payload,
            }),
        }),
        unsubscribe: builder.mutation({
            query: (payload) => ({
                url: `/store/mailing-list/unsubscribe`,
                method: "POST",
                body: payload,
            }),
        }),
        sendTestEmail: builder.mutation({
            query: (payload) => ({
                url: `/admin/mailing-list/campaigns/${payload.campaignId}/send-test-email`,
                method: "POST",
                body: {email: payload.email},
            }),
        }),
        getSeatingCharts: builder.query<SeatingChart[], string>({
            query: (accountId) => ( {url: `/admin/c/accounts/${accountId}/seating-charts`}),
            transformResponse: (response: {data: SeatingChart[]}) => response.data,
        }),
        createSeatingChart: builder.mutation({
            query: (payload) => ({
                url: `/admin/c/seating-charts`,
                method: "POST",
                body: {name: payload.name, accountId: payload.accountId},
            }),
            transformResponse: (response: { data: SeatingChart } ) => (response.data),
        }),
        getSeatingChart: builder.mutation<SeatingChart, string>({
            query: (id) => ({
                url: `/store/c/seating-charts/${id}`,
                method: "POST"
            }),
            transformResponse: (response: { data: SeatingChart } ) => (response.data),
        }),
        updateSeatingChart: builder.mutation<SeatingChart, any>({
            query: (payload) => ({
                url: `/admin/c/seating-charts`,
                method: "PUT",
                body: payload
            }),
            transformResponse: (response: { data: SeatingChart } ) => (response.data),
        }),
        getSeatAllocations: builder.mutation<SeatAllocation[], {cartId?: string, variantId: string}>({
            query: (payload) => ({
                url: `/store/c/seat-allocations/variant`,
                method: "POST",
                body: payload
            }),
            transformResponse: (response: { data: SeatAllocation[] } ) => (response.data),
        }),
        reserveSeats: builder.mutation<Cart, ReserveSeatValues>({
            query: (payload) => ({
                url: `/store/c/reserve-seats`,
                method: "POST",
                body: payload
            }),
            transformResponse: (response: { data: Cart } ) => (response.data),
        }),
        blockSeats: builder.mutation<void, BlockSeatsValues>({
            query: (payload) => ({
                url: `/admin/c/block-seats`,
                method: "POST",
                body: payload
            })
        }),
        unblockSeats: builder.mutation<void, BlockSeatsValues>({
            query: (payload) => ({
                url: `/admin/c/unblock-seats`,
                method: "POST",
                body: payload
            })
        }),
        updateSeatPrices: builder.mutation<void, SeatPricesValues>({
            query: (payload) => ({
                url: `/admin/c/seat-prices`,
                method: "POST",
                body: payload
            })
        }),
        getGiftCardProductsToManage: builder.query<PaginatedList<Product>, PaginationInput & {accountId: string}>({
            query: (input) => ({
                url: `/admin/c/gift-cards?query=${Math.random()}`,
                params: input
            }),
            providesTags: ['GiftCards']
        }),
        addGiftCard: builder.mutation<Product, GiftCardValues>({
            query: (payload) => ({
                url: '/admin/c/gift-cards',
                method: "POST",
                body: payload
            }),
            transformResponse: (response: { data: Product } ) => (response.data),
        }),
        updateGiftCard: builder.mutation<Product, GiftCardValues>({
            query: (payload) => ({
                url: '/admin/c/gift-cards',
                method: "PUT",
                body: payload
            }),
            transformResponse: (response: { data: Product } ) => (response.data),
            invalidatesTags: ['GiftCards']
        }),
        getPosLocationByLocationIdentifier: builder.mutation<PosLocation, string>({
            query: (identifier) => ({
                url: '/store/c/pos/locations',
                method: "POST",
                body: {identifier}
            }),
            transformResponse: (response: { data: PosLocation } ) => (response.data),
        }),
        sendPaymentPromptToPos: builder.mutation<PosStatus, string>({
            query: (cartId) => ({
                url: '/store/c/pos/send',
                method: "POST",
                body: {cartId}
            }),
            transformResponse: (response: { data: PosStatus } ) => (response.data),
        }),
        simulatePayment: builder.mutation<any, string>({
            query: (readerId) => ({
                url: '/store/c/stripe/simulate-payment',
                method: "POST",
                body: {readerId}
            })
        }),
        getPosCartStatus: builder.mutation<PosStatus, string>({
            query: (cartId) => ({
                url: '/store/c/pos/cart-status',
                method: "POST",
                body: {cartId}
            }),
            transformResponse: (response: { data: PosStatus } ) => (response.data),
        }),
        getDiscountCodeEmailActions: builder.query<DiscountEmailAction[], string>({
            query: (discountId) => ( {url: `/admin/c/actions/discounts/${discountId}`}),
            transformResponse: (response: {data: DiscountEmailAction[]}) => response.data,
        }),
        createDiscountCodeEmailAction: builder.mutation<DiscountEmailAction, DiscountEmailActionValues>({
            query: (payload) => ({
                url: '/admin/c/actions/discounts',
                method: "POST",
                body: payload
            }),
            transformResponse: (response: { data: DiscountEmailAction } ) => (response.data),
        }),
        saveDiscountCodeEmailAction: builder.mutation<DiscountEmailAction, DiscountEmailActionValues>({
            query: (payload) => ({
                url: `/admin/c/actions/discounts/${payload.id}`,
                method: "PUT",
                body: payload
            }),
            transformResponse: (response: { data: DiscountEmailAction } ) => (response.data),
        }),
        deleteDiscountCodeEmailAction: builder.mutation<void, string>({
            query: (id) => ({
                url: `/admin/c/actions/discounts/${id}`,
                method: "DELETE",
            })
        }),
        getAccountPrivileges: builder.query<AccountPrivilege[], string>({
            query: (accountId) => ( {url: `/admin/c/accounts/${accountId}/privileges`}),
            transformResponse: (response: {data: AccountPrivilege[]}) => response.data,
        }),
        getPermissions: builder.query<Permission[], void>({
            query: (accountId) => ( {url: `/admin/c/permissions`}),
            transformResponse: (response: {data: Permission[]}) => response.data,
        }),
        deleteAccountPrivilege: builder.mutation<void, string>({
            query: (id) => ({
                url: `/admin/c/privileges/${id}`,
                method: "DELETE",
            })
        }),
        updateAccountPrivilege: builder.mutation<AccountPrivilege, AccountPrivilegeValues>({
            query: (payload) => ({
                url: `/admin/c/privileges/${payload.privilegeId}`,
                method: "PUT",
                body: {permissionId: payload.permissionId}
            }),
            transformResponse: (response: { data: AccountPrivilege } ) => (response.data),
        }),
        addAccountPrivilege: builder.mutation<AccountPrivilege, AccountPrivilegeValues>({
            query: (payload) => ({
                url: `/admin/c/privileges`,
                method: "POST",
                body: {email: payload.email, accountId: payload.accountId, permissionId: payload.permissionId}
            }),
            transformResponse: (response: { data: AccountPrivilege } ) => (response.data),
        }),
        getPayableReferralFeeAmounts: builder.mutation<ReferralFeeAmounts[], string>({
            query: (accountId) => ({
                url: `/admin/c/referrals/payable-amounts`,
                method: "POST",
                body: {accountId}
            }),
            transformResponse: (response: { data: ReferralFeeAmounts[] } ) => (response.data),
        }),
        getReferralTransactions: builder.mutation<PaginatedList<ReferralTransaction>, PaginationInput & {accountId: string}>({
            query: (payload) => ({
                url: `/admin/c/referrals/transactions`,
                method: "POST",
                body: payload
            }),
            transformResponse: (response: { data: PaginatedList<ReferralTransaction> } ) => (response.data),
        }),
        getReferredAccountsSummary: builder.mutation<ReferredAccountTotal[], string>({
            query: (accountId) => ({
                url: `/admin/c/referrals/referred-account-summary`,
                method: "POST",
                body: {accountId}
            }),
            transformResponse: (response: { data: ReferredAccountTotal[]} ) => (response.data),
        }),
        createProductAvailableNotification: builder.mutation<void, NotifyWhenProductAvailableValues>({
            query: (payload) => ({
                url: `/store/c/notifications/product-available`,
                method: "POST",
                body: payload
            })
        }),
        downloadSubscribersByMailingListId: builder.mutation<string, string>({
            query(mailingListId) {
                return {
                    url: `/admin/c/mailing-lists/download-subscribers`,
                    method: "POST",
                    responseHandler: async (response) => window.URL.createObjectURL(await response.blob()),
                    cache: "no-cache",
                    body: {mailingListId}
                };
            },
        }),
        resendVerificationEmail: builder.mutation<any, string>({
            query: (sub) => ({
                url: `/store/c/auth/resend-verification-email`,
                method: "POST",
                body: {sub}
            })
        }),
        createMassRefundForProductVariant: builder.mutation<any, string>({
            query: (variantId) => ({
                url: `/admin/c/products/mass-refund`,
                method: "POST",
                body: {variantId}
            })
        }),
        checkInventory: builder.mutation<boolean, string>({
            query: (cartId) => ({
                url: `/store/c/carts/check-inventory`,
                method: "POST",
                body: {cartId},
            }),
            transformResponse: (response: { data: boolean} ) => (response.data),
        }),
        getBatchJobLogs: builder.query<BatchJobLog[], string>({
            query: (batchJobId) => ( {url: `/admin/c/batch-jobs/${batchJobId}/logs`}),
            transformResponse: (response: {data: BatchJobLog[]}) => response.data,
        }),
        submitSurvey: builder.mutation<any, any>({
            query: (payload) => ({
                url: `/store/c/surveys/${payload.surveyId}`,
                method: "POST",
                body: payload,
            }),
            transformResponse: (response: { data: boolean} ) => (response.data),
        }),

    })
})


// Export the auto-generated hook for the `getPosts` query endpoint
export const {
    useSubmitSurveyMutation,
    useLazyGetBatchJobLogsQuery,
    useCheckInventoryMutation,
    useCreateMassRefundForProductVariantMutation,
    useResendVerificationEmailMutation,
    usePublicDownloadPdfByOrderIdMutation,
    useDownloadSubscribersByMailingListIdMutation,
    useCreateProductAvailableNotificationMutation,
    useGetSingleProductSalesSummaryQuery,
    useGetReferredAccountsSummaryMutation,
    useGetReferralTransactionsMutation,
    useGetPayableReferralFeeAmountsMutation,
    useUpdateAccountPrivilegeMutation,
    useAddAccountPrivilegeMutation,
    useDeleteAccountPrivilegeMutation,
    useGetPermissionsQuery,
    useLazyGetAccountPrivilegesQuery,
    useDeleteDiscountCodeEmailActionMutation,
    useSaveDiscountCodeEmailActionMutation,
    useCreateDiscountCodeEmailActionMutation,
    useGetDiscountCodeEmailActionsQuery,
    useGetPosCartStatusMutation,
    useSimulatePaymentMutation,
    useSendPaymentPromptToPosMutation,
    useGetPosLocationByLocationIdentifierMutation,
    useGetAllAccountsQuery,
    useUpdateGiftCardMutation,
    useAddGiftCardMutation,
    useLazyGetGiftCardProductsToManageQuery,
    useLazyGetProductCategoriesForAccountQuery,
    useUpdateSeatPricesMutation,
    useUnblockSeatsMutation,
    useBlockSeatsMutation,
    useReserveSeatsMutation,
    useGetSeatAllocationsMutation,
    useUpdateSeatingChartMutation,
    useGetSeatingChartMutation,
    useCreateSeatingChartMutation,
    useLazyGetSeatingChartsQuery,
    useSendTestEmailMutation,
    useUnsubscribeMutation,
    useUpdateAccountSettingsMutation,
    useGetMailingListQuery,
    useLazyGetImagesQuery,
    useUploadSingleImageMutation,
    useUpdateCampaignEmailContentMutation,
    useDownloadPdfByOrderIdMutation,
    useDeleteTemplateMutation,
    useUpdateTemplateMutation,
    useCreateTemplateMutation,
    useLazyGetTemplatesQuery,
    useSendHtmlEmailMutation,
    useParseTemplateMutation,
    useLazyGetTemplateQuery,
    useGetTemplateQuery,
    useGetContestWinnersQuery,
    useGetContestEntriesQuery,
    useUpdateContestMutation,
    useCompleteContestEntryMutation,
    useCreateContestEntryMutation,
    useGetContestQuery,
    useGetContestsQuery,
    useCreateContestMutation,
    useGetGamesQuery,
    useDeleteNotificationSubscriptionMutation,
    useCreateProductSaleNotificationMutation,
    useGetProductSaleNotificationSubscriptionsQuery,
    useDeleteContentBlockMutation,
    useGetContentBlockMutation,
    useUpdateContentBlockMutation,
    useCreateContentBlockForProductMutation,
    useGetContentBlocksForProductQuery,
    useLazyGetSiteQuery,
    useCreateFeedbackMutation,
    useDeletePaymentDestinationMutation,
    useGetAccountQuery,
    useUpdateAccountV2Mutation,
    useGetReviewsByUserQuery,
    useLazyGetListSubscribersQuery,
    useImportSubscribersIntoListMutation,
    useAddSubscriberToMailingListMutation,
    useUpdateCampaignStatusMutation,
    useUpdateCampaignMutation,
    useGetCampaignQuery,
    useLazyGetCampaignQuery,
    useCreateCampaignMutation,
    useCreateMailingListMutation,
    useGetMailingListsMutation,
    useGetCampaignsQuery,
    useGetCustomerReviewsQuery,
    useGetProductQuery,
    useGetReviewsQuery,
    useGetSingleReviewMutation,
    usePostReviewMutation,
    useLazyGetCustomerOrdersQuery,
    useGetReturnsQuery,
    useLazyGetOrderDetailQuery,
    useGetOrderDetailQuery,
    useCreateCustomerMutation,
    useGetDraftOrderInvitesQuery,
    useCreateDraftOrderMutation,
    useGetDraftOrderInviteVariantsQuery,
    useCreateDraftOrderInviteMutation,
    useAddProductCategoryToAccountMutation,
    useLazyFindOrdersQuery,
    useLazyEncryptStringQuery,
    useGetPublicProductSalesSummaryQuery,
    useSendAbandonedCartEmailMutation,
    useLazyGetAbandonedCartEmailQuery,
    useGetAbandonedCartsQuery,
    useLazyGetCityQuery,
    useUpdateCityMutation,
    useAddCityMutation,
    useGetCitiesQuery,
    useLazyGetTicketsForVariantQuery,
    useJoinTicketGroupMutation,
    useLazyGetTicketGroupQuery,
    useInviteParticipantMutation,
    useCloneEventMutation,
    useLazyGetProductReferrersQuery,
    useGetPaymentAccountsQuery,
    useEnablePaymentDestinationMutation,
    useMarkAsTippingPaymentDestinationMutation,
    useGetAccountLinksNewMutation,
    useLazyGetPaymentAccountsQuery,
    useLazyGetProductDetailQuery,
    useDeleteSpoofedUserMutation,
    useSpoofUserMutation,
    useAddProductCategoryMutation,
    useUpdateProductCategoryMutation,
    useGetProductCategoryQuery,
    useLazyGetProductCategoryQuery,
    useAddAccountMutation,
    useUpdateAccountMutation,
    useLazyGetAccountQuery,
    useGetProductCategoriesForUserQuery,
    useLazyGetDiscountQuery,
    useGetRegionsQuery,
    useLazyGetDiscountsByProductIdQuery,
    useAddDiscountByProductIdMutation,
    useDeleteDiscountMutation,
    useUpdateDiscountMutation,
    useLazyGetOrdersByProductIdQuery,
    useGetTimezonesQuery,
    useGetAccountsQuery,
    useUpdateVenueSubscriptionMutation,
    useGetVenueNotificationTypesQuery,
    useGetVenueNotificationSettingsQuery,
    useUnfollowVenueMutation,
    useFollowVenueMutation,
    useLazyGetEmailCountByVariantIdQuery,
    useGetCountriesQuery,
    useGetProvincesQuery,
    useReturnOrderItemsMutation,
    useRefundOrderItemsMutation,
    useSendEmailByProductVariantMutation,
    useLazyGetTransfersForConnectedAccountQuery,
    useCancelTipPaymentIntentMutation,
    useCreateTipPaymentIntentMutation,
    useLazyGetParticipantUserQuery,
    useGetVenuesQuery,
    useLazyGetVenueQuery,
    useUpdateVenueMutation,
    useLazyGetParticipantQuery,
    useUpdateParticipantMutation,
    useCreateParticipantMutation,
    useLazyGetParticipantsQuery,
    useGetParticipantsQuery,
    useCashOutMutation,
    useLazyGetPaymentInfoByProductIdQuery,
    useResetCustomerStripeMutation,
    useResetConnectedAccountMutation,
    useLazyGetUserQuery,
    useCreateTransferMutation,
    useLazyGetAccountLinksQuery,
    useLazyGetProductsToManageQuery,
    useUpdateAdminUserMutation,
    useDeleteProductMutation,
    useAddAdminUserMutation,
    useGetAdminUsersQuery,
    useLogoutCustomerMutation,
    useLazyGetCustomerUserQuery,
    useLogoutAdminUserMutation,
    useLazyGetAdminUserQuery,
    useGetCurrenciesQuery,
    useGetVenueArrangementsQuery,
    useAddVenueMutation,
    useLazyGetOrdersForLoggedInAdminUserQuery,
    useLazyGetCustomersQuery,
    useLazyGetOrdersByCustomerIdQuery,
    useLazyGetProductVariantQuery,
    useAddEventMutation,
    useCheckInTicketMutation,
    useUpdateEventMutation,
    useLazyGetTicketsQuery,
    useLazyGetProductQuery,
    useLazyGetOrderByCartIdQuery,
    useLazyGetProductSalesSummaryQuery
} = apiSlice

function cacheBusterQueryParams() {
    return {cache: Math.random()}
}