import {loadStripe} from "@stripe/stripe-js";

export const loadStripeByRegion = () => {
    return loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY as string)
}

export const getStripePaymentProviderId = () => {
    return "custom-stripe-provider"
}