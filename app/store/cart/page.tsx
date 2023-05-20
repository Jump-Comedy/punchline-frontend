"use client";
import {useEffect, useState} from "react";
import {useSelector} from "react-redux";
import {addPromoCode, fetchCart, removePromoCode, replaceCart, selectCartState} from "../../../store/cart-slice";
import {useAppDispatch} from "../../../store/store";
import {Elements} from "@stripe/react-stripe-js";
import StripePaymentForm from "../../../components/Form";
import {formatRegionAmount} from "../../../utils/price";
import {addError, clearMessages} from "../../../store/messages-slice";
import {toast, ToastContainer} from 'react-toastify';
import Link from "next/link";
import CartTotals from "../../../components/cart-totals";
import {useMedusa} from "../../../hooks/medusa";
import {toastOptions} from "../../../utils/toast-options";
import {BeatLoader} from "react-spinners";
import {getStripePaymentProviderId, loadStripeByRegion} from "../../../utils/load-stripe";
import {createBeginCheckoutPayload, createViewCartPayload, sendGaEvent} from "../../../utils/google-analytics";
import {Cart} from "@medusajs/medusa";
import Head from "next/head";
import {scrollToTop} from "../../../utils/scroll-to-top";
import {useSearchParams} from "next/navigation";
import {Stripe} from "@stripe/stripe-js";
import {ReadonlyURLSearchParams} from "next/dist/client/components/navigation";
import {createCustomer, validateCustomerCartFields} from "../../../utils/cart";
import CustomerFieldsForCheckout from "../../../components/forms/customer-fields-for-checkout";
import CartItems from "../../../components/cart-items";
import useCustomerInfoValues from "../../../hooks/customer-info-values";

export type CartCustomerValues = {
    firstName: string
    lastName: string
    email: string
}
const stripePromise = loadStripeByRegion()
export default function Page() {

    const {medusa} = useMedusa()
    const searchParams = useSearchParams() as ReadonlyURLSearchParams
    const cartId = searchParams.get("cartId")
    const [showPaymentSection, setShowPaymentSection] = useState(false);
    const [clientSecret, setClientSecret] = useState<string>()
    const [loadingPaymentSection, setLoadingPaymentSection] = useState(false)
    const cart = useSelector(selectCartState) as Cart;
    const [showPromoCodeForm, setShowPromoCodeForm] = useState(false)
    const [promoCode, setPromoCode] = useState("")
    const [viewCartEventSent, setViewCartEventSent] = useState(false)
    const {customerInfoInitialValues, loggedIn} = useCustomerInfoValues()

    useEffect(() => {
        if (cartId) {
            localStorage.setItem("cartId", cartId as string)
            dispatch(fetchCart())
        }
    }, [cartId])

    const applyPromoCode = async (e: any) =>  {
        e.preventDefault()
        if (promoCode.trim() !== '') {
            const result = await dispatch(addPromoCode(promoCode))
            if (!result.payload) {
                toast.warning("Could not apply promo code", toastOptions);
            } else {
                toast.success('Promo code applied', toastOptions);
            }
        }
    }

    const removeDiscount = async (code: string) => {
        if (code.trim() !== '') {
            const result = await dispatch(removePromoCode(code))
            if (!result.payload) {
                toast.warning("Could not remove promo code", toastOptions);
            } else {
                toast.success('Promo code removed', toastOptions);
            }
        }
    }


    useEffect(() => {
        if (cart && cart.region && !viewCartEventSent) {
            sendGaEvent('view_cart', createViewCartPayload(cart as Cart))
            setViewCartEventSent(true)
        }
    }, [cart, viewCartEventSent])

    const dispatch = useAppDispatch();

    const updateQuantity = async (result: any) => {
        if (!result.payload) {
            toast.warning('Could not update quantity.', toastOptions);
            return
        }
        toast.success('Quantity updated', toastOptions);
    }
    const deleteLineItem = async () => {
        toast.success('Item removed from cart', {...toastOptions});
    }

    const continueToPayment = async (values: CartCustomerValues) => {
        dispatch(clearMessages())
        try {
            validateCustomerCartFields(values)
        } catch (e: any) {
            dispatch(addError(e.errors))
            scrollToTop()
            return
        }
        if (!loggedIn) {
            await createCustomer(values, cart.id, medusa)
        }
        sendGaEvent('begin_checkout', createBeginCheckoutPayload(cart as Cart))
        await showStripeForm()
        setShowPaymentSection(true)
    }

    const showStripeForm = async () => {
        setLoadingPaymentSection(true)
        if (cart.payment_sessions && cart.payment_sessions.length !== 0) {
            medusa.carts.setPaymentSession(cart.id as string, {
                provider_id: getStripePaymentProviderId()
            }).then(async ({cart}) => {
                setClientSecret(cart.payment_session?.data.client_secret as string);
                await dispatch(replaceCart(cart))
                setLoadingPaymentSection(false)
            }).catch((e) => {
                dispatch(addError("Could not set payment session after one was found. " + e))
                setLoadingPaymentSection(false)
            })
            return;
        }
        medusa.carts.createPaymentSessions(cart.id as string)
            .then(({cart}) => {
                //check if stripe is selected
                const isStripeAvailable = cart.payment_sessions?.some((session) => session.provider_id === getStripePaymentProviderId());
                if (!isStripeAvailable) {
                    dispatch(addError("Payment provider not available."))
                    setLoadingPaymentSection(false)
                    return;
                }
                //select stripe payment session
                medusa.carts.setPaymentSession(cart.id, {
                    provider_id: getStripePaymentProviderId()
                }).then(({cart}) => {
                    setClientSecret(cart.payment_session?.data.client_secret as string);
                    dispatch(replaceCart(cart))
                    setLoadingPaymentSection(false)
                }).catch((e: any) => {
                    dispatch(addError("Could not set payment session after one was created. " + e.toString()))
                    setLoadingPaymentSection(false)
                })
            }).catch((e: any) => {
            dispatch(addError("Could not create a payment session. " + e.toString()))
            setLoadingPaymentSection(false)
        })
    }
    const head = <Head>
        <title>Cart - My Comedy Tickets</title>
    </Head>

    if (!cart || cart.items?.length === 0) {
        return <div className="max-w-2xl mx-auto pt-16 pb-24 px-4 sm:px-6 lg:max-w-7xl lg:px-8">{head}
            The cart is empty. <Link className={"link"} href={"/store/events/list"}>Check out other shows</Link>.</div>
    }
    return <div className="bg-gray-50">
        {head}
        <ToastContainer />
        <div className="max-w-2xl mx-auto pt-16 pb-24 px-4 sm:px-6 lg:max-w-7xl lg:px-8">
            <h2 className="sr-only">Checkout</h2>
            <div className="lg:grid lg:grid-cols-2 lg:gap-x-12 xl:gap-x-16">
                <div className="mt-10 lg:mt-0">
                    <h2 className="text-lg font-medium text-gray-900">Order summary</h2>

                    <div className="mt-4 bg-white border border-gray-200 rounded-lg shadow-sm">
                        <h3 className="sr-only">Items in your cart</h3>
                        <CartItems deleteLineItem={deleteLineItem} updateQuantity={updateQuantity}/>
                        <CartTotals onRemoveDiscount={(code: string) => removeDiscount(code)}  cart={cart}/>
                        <ul role="list" className="divide-y divide-gray-200">
                            {!showPromoCodeForm && <li className={"flex py-6 px-4 sm:px-6"}><a href={"#"} onClick={(e: any) => { e.preventDefault(); setShowPromoCodeForm(true) }}>Have a promo code?</a></li>}
                            {showPromoCodeForm && <li className={"flex py-6 px-4 sm:px-6"}><input type={"text"} className={"border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"} onChange={e => setPromoCode(e.target.value)}/> <button className={"ml-2"} onClick={applyPromoCode}>Apply</button></li>}
                        </ul>
                    </div>
                </div>
                <div>
                    <div>
                        <h2 className="text-lg font-medium text-gray-900 mt-4 md:mt-0">Checkout</h2>
                        <CustomerFieldsForCheckout loggedIn={loggedIn} initialValues={customerInfoInitialValues} onSubmit={continueToPayment}/>
                    </div>
                    {loadingPaymentSection && <div className="mt-10 border-t border-gray-200 pt-10">
                        <BeatLoader color="#c41141"/>
                    </div>}

                    {/* Payment */}
                    {showPaymentSection && <form id={"payment-form"}><div className="mt-10 border-t border-gray-200 pt-10">
                        <h2 className="text-lg font-medium text-gray-900">Payment</h2>
                        <div className="mt-6 grid gap-y-6 gap-x-4">
                            {clientSecret && <Elements stripe={stripePromise as unknown as Stripe} options={{
                                clientSecret
                            }}><StripePaymentForm customerValues={customerInfoInitialValues} total={formatRegionAmount(cart.region, cart.total)} clientSecret={clientSecret}/></Elements>}
                        </div>
                    </div></form>}
                </div>



            </div>
        </div>
    </div>
}