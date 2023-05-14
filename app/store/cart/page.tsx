"use client";
import {TrashIcon} from '@heroicons/react/solid'
import {useEffect, useState} from "react";
import {useSelector} from "react-redux";
import {
    addPromoCode,
    deleteLineItemFromCart,
    fetchCart,
    removePromoCode,
    replaceCart,
    selectCartState,
    updateLineItemQuantity
} from "../../../store/cart-slice";
import {useAppDispatch} from "../../../store/store";
import {Elements} from "@stripe/react-stripe-js";
import StripePaymentForm from "../../../components/Form";
import Image from "next/image";
import {formatRegionAmount} from "../../../utils/price";
import {addError, clearMessages} from "../../../store/messages-slice";
import {toast, ToastContainer} from 'react-toastify';
import Link from "next/link";
import {toShowtime} from "../../../utils/date";
import {object, string} from 'yup';
import CartTotals from "../../../components/cart-totals";
import {useStoreUser} from "../../../hooks/store-user";
import {useMedusa} from "../../../hooks/medusa";
import {toastOptions} from "../../../utils/toast-options";
import {BeatLoader} from "react-spinners";
import {getStripePaymentProviderId, loadStripeByRegion} from "../../../utils/load-stripe";
import {createBeginCheckoutPayload, createViewCartPayload, sendGaEvent} from "../../../utils/google-analytics";
import {Cart} from "@medusajs/medusa";
import Head from "next/head";
import {Form, Formik} from "formik";
import {TextInput} from "../../../components/forms/text-input";
import {scrollToTop} from "../../../utils/scroll-to-top";
import {usePathname, useSearchParams} from "next/navigation";
import {Stripe} from "@stripe/stripe-js";
import {ReadonlyURLSearchParams} from "next/dist/client/components/navigation";
import {getVariantDisplayTitle} from "../../../components/variant-info";

export type CartCustomerValues = {
    firstName: string
    lastName: string
    email: string
}
const stripePromise = loadStripeByRegion()
export default function Page() {

    const {medusa} = useMedusa()
    const pathname = usePathname()
    const searchParams = useSearchParams() as ReadonlyURLSearchParams
    const cartId = searchParams.get("cartId")
    const [showPaymentSection, setShowPaymentSection] = useState(false);
    const [clientSecret, setClientSecret] = useState<string>()
    const [loadingPaymentSection, setLoadingPaymentSection] = useState(false)
    const cart = useSelector(selectCartState) as Cart;
    const {loggedIn, customer} = useStoreUser()
    const [showPromoCodeForm, setShowPromoCodeForm] = useState(false)
    const [promoCode, setPromoCode] = useState("")
    const [quantityMap, setQuantityMap] = useState<Map<string, number>>(new Map())
    const [viewCartEventSent, setViewCartEventSent] = useState(false)
    const [customerInfoInitialValues, setCustomerInfoInitialValues] = useState<CartCustomerValues>({
        firstName: "",
        lastName: "",
        email: ""
    })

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
        if (loggedIn) {
            setCustomerInfoInitialValues({
                email: customer?.email as string,
                firstName: customer?.first_name as string,
                lastName: customer?.last_name as string
            })
        }
    }, [loggedIn])

    useEffect(() => {
        if (cart && cart.region && !viewCartEventSent) {
            sendGaEvent('view_cart', createViewCartPayload(cart as Cart))
            setViewCartEventSent(true)
        }
    }, [cart, viewCartEventSent])

    const dispatch = useAppDispatch();
    const updateQuantity = async (lineItemId: string) => {
        if (!quantityMap.has(lineItemId)) return;
        const quantity = quantityMap.get(lineItemId) as number
        if (isNaN(quantity)) return;
        const result = await dispatch(updateLineItemQuantity({lineItemId, quantity}))
        if (!result.payload) {
            toast.warning('Could not update quantity.', toastOptions);
            return
        }
        toast.success('Quantity updated', toastOptions);
    }
    const deleteLineItem = async (e: any, lineItemId: string) => {
        e.preventDefault();
        await dispatch(deleteLineItemFromCart(lineItemId))
        toast.success('Item removed from cart', {...toastOptions});
    }

    const continueToPayment = async (values: CartCustomerValues) => {
        dispatch(clearMessages())
        let customerSchema = object({
            email: string().required("Email is required.").email("Email is required."),
            firstName: string().required("First name is required."),
            lastName: string().required("Last name is required.")
        })
        try {
            customerSchema.validateSync(values, {abortEarly: false})
        } catch (e: any) {
            dispatch(addError(e.errors))
            scrollToTop()
            return
        }
        if (!loggedIn) {
            let newCustomer
            try {
                const response = await medusa.customers.create({
                    email: values.email,
                    first_name: values.firstName,
                    last_name: values.lastName,
                    password: Math.random() + ''
                })
                newCustomer = response.customer
            } catch (e: any) {
                // could not create customer
            }
            if (newCustomer) {
                await medusa.carts.update(cart.id as string, {
                    customer_id:  newCustomer.id
                })
            } else {
                await medusa.carts.update(cart.id as string, {
                    email: values.email
                })
            }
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
                        <ul role="list" className="divide-y divide-gray-200">
                            {cart.items?.map((item) => (
                                <li key={item.id} className="flex py-6 px-4 sm:px-6">
                                    <div className="flex-shrink-0">
                                        {item.variant.product.thumbnail && <Image alt="Product Image" src={item.variant.product.thumbnail as string} priority={true} width={300} height={300} className="w-20 rounded-md" />}
                                    </div>

                                    <div className="ml-6 flex-1 flex flex-col">
                                        <div className="flex">
                                            <div className="min-w-0 flex-1">
                                                <h4 className="text-sm">
                                                    <a href={`/store/events/view/${item.variant.product.id}`} className="font-medium text-gray-700 hover:text-gray-800">
                                                        {item.variant.product.title}
                                                    </a>
                                                </h4>
                                                <p className="mt-1 text-sm text-gray-500">{getVariantDisplayTitle(item.variant, false)}</p>
                                            </div>

                                            <div className="ml-4 flex-shrink-0 flow-root">
                                                <button
                                                    onClick={(e) => deleteLineItem(e, item.id)}
                                                    type="button"
                                                    className="-m-2.5 bg-white p-2.5 flex items-center justify-center text-gray-400 hover:text-gray-500"
                                                >
                                                    <span className="sr-only">Remove</span>
                                                    <TrashIcon className="h-5 w-5" aria-hidden="true" />
                                                </button>
                                            </div>
                                        </div>

                                        <div className="flex-1 pt-2 flex justify-between items-center">
                                            <p className="text-sm font-medium text-gray-900">{formatRegionAmount(cart.region, item.unit_price)}</p>

                                            <div className="ml-4">
                                                <label htmlFor="quantity" className="sr-only">
                                                    Quantity
                                                </label>
                                                <div className={"grid grid-cols-2 items-center"}>
                                                <input name={"quantity"} autoComplete={"off"} onChange={e => {
                                                    setQuantityMap(qm => {
                                                        qm.set(item.id, parseInt(e.target.value))
                                                        return qm;
                                                    })
                                                }} defaultValue={item.quantity} type={"text"}
                                                       className="rounded-md border w-16 border-gray-300 text-base font-medium text-gray-700 text-left shadow-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"/>
                                                <a className={"pl-1 text-sm text-gray-700"} href={"#"} onClick={e => {e.preventDefault(); updateQuantity(item.id)}}>Update</a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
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
                        <Formik enableReinitialize={true} initialValues={customerInfoInitialValues} onSubmit={continueToPayment}>{props => <Form>
                        <div className="mt-4">
                            <div className="mt-1 flex flex-wrap gap-2 md:gap-2">
                                <div className="form-control w-full">
                                    <TextInput label="First Name" name="firstName" type="text"
                                               readOnly={props.values.firstName && loggedIn}
                                               className={`input w-full ${props.values.firstName && loggedIn ? 'input-disabled focus:ring-0 outline-0 border-none' : 'input-bordered '}`}/>
                                </div>
                                <div className="form-control w-full">
                                    <TextInput label="Last Name" name="lastName" type="text"
                                               readOnly={props.values.lastName && loggedIn}
                                               className={`input w-full ${props.values.lastName && loggedIn ? 'input-disabled focus:ring-0 outline-0 border-none' : 'input-bordered '}`}/>
                                </div>
                                <div className="form-control w-full">
                                    <TextInput label="Email" name="email" type="text" autoComplete="email"
                                               readOnly={props.values.email && loggedIn}
                                               className={`input w-full ${props.values.email && loggedIn ? 'input-disabled focus:ring-0 outline-0 border-none' : 'input-bordered '}`}/>
                                </div>
                                {!loggedIn && <div className="mt-1 mb-1">
                                    <Link href={`${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}/mct/login/customer?returnTo=/${pathname}`} className="btn-link a-sign-in-link">
                                        or Sign In (social logins available)
                                    </Link></div>}
                            </div>
                        </div>
                        <div className="mt-4">
                            {!showPaymentSection && <button
                                type={"submit"}
                                className="w-full bg-indigo-600 border border-transparent rounded-md shadow-sm py-3 px-4 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-50 focus:ring-indigo-500"
                            >
                                Continue to Payment
                            </button>}
                        </div>
                        </Form>}</Formik>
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