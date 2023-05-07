import {loadStripe} from "@stripe/stripe-js";
import {Region} from "@medusajs/medusa";

const getRegion = (): (Region | undefined) => {
    let region: Region | string | null = null
    if (typeof window !== 'undefined') {
        region = localStorage.getItem("region")
        if (region) {
            region = JSON.parse(region as string)
            return region as Region
        }
    }
    return undefined
}

export const loadStripeByRegion = () => {
    let stripeKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY as string
    const region = getRegion()
    if (region && region.currency_code === 'usd') {
        stripeKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY_US as string
    }
    return loadStripe(stripeKey)
}

export const getStripePaymentProviderId = () => {
    let provider = "custom-stripe-provider"
    const region = getRegion()
    if (region && region.currency_code === 'usd') {
        provider = "custom-stripe-provider-us"
    }
   return provider
}
