import {TrashIcon} from '@heroicons/react/solid'
import {loadStripe} from "@stripe/stripe-js";
import {ReactElement, useEffect, useState} from "react";
import {useSelector} from "react-redux";
import {
    deleteLineItemFromCart,
    replaceCart,
    selectCartId,
    selectCartState,
    updateLineItemQuantity
} from "../../store/cart-slice";
import {useAppDispatch} from "../../store/store";
import StoreLayout from "../../components/layout/store-layout";
import {Elements} from "@stripe/react-stripe-js";
import Form from "../../components/Form";
import Image from "next/image";
import {formatRegionAmount} from "../../utils/price";
import {addError, clearMessages} from "../../store/messages-slice";
import {toast, ToastContainer} from 'react-toastify';
import Link from "next/link";
import {toShowtime} from "../../utils/date";
import {Cart} from "@medusajs/medusa";
import {string} from 'yup';
import CartTotals from "../../components/cart-totals";
import {useRouter} from "next/router";
import {useStoreUser} from "../../hooks/store-user";
import {INITIATED_AUTH_FROM_PATH} from "../../models/models";
import {useMedusa} from "../../hooks/medusa";
import {NextPageWithLayout} from "../_app";
import {toastOptions} from "../../utils/toast-options";
import {BeatLoader} from "react-spinners";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY as string);
const Page: NextPageWithLayout = () => {

    const router  = useRouter()
    const {medusa} = useMedusa()

    const [showPaymentSection, setShowPaymentSection] = useState(false);
    const [clientSecret, setClientSecret] = useState<string>()
    const [email, setEmail] = useState<string>()
    const [emailReadOnly, setEmailReadOnly] = useState(false)
    const [loadingPaymentSection, setLoadingPaymentSection] = useState(false)
    const cart = useSelector(selectCartState);
    const cartId = useSelector(selectCartId);
    const {loggedIn, email: customerEmail} = useStoreUser()

    useEffect(() => {
        if (loggedIn) {
            setEmailReadOnly(true)
            setEmail(customerEmail)
        }
    }, [loggedIn, setEmailReadOnly, setEmail, customerEmail])

    const dispatch = useAppDispatch();
    const updateQuantity = async (lineItemId: string, quantity: number) => {
        await dispatch(updateLineItemQuantity({lineItemId, quantity}))
        const cart = await addServiceChargeShippingMethod();
        if (cart) {
            dispatch(replaceCart(cart))
            toast.success('Quantity updated', toastOptions);
        }
    }
    const deleteLineItem = async (e: any, lineItemId: string) => {
        e.preventDefault();
        await dispatch(deleteLineItemFromCart(lineItemId))
        const cart = await addServiceChargeShippingMethod();
        if (cart) {
            dispatch(replaceCart(cart))
            toast.success('Item removed from cart', {...toastOptions});
        }
    }
    const addServiceChargeShippingMethod = async (): Promise<Partial<Cart> | void> => {
        const shippingOptions = (await medusa.shippingOptions.listCartOptions(cartId as string)).shipping_options
        const serviceFeesOption = shippingOptions.find((so) => so.provider_id === "service-fees")
        if (serviceFeesOption) {
            const response = await medusa.carts.addShippingMethod(cartId as string, {option_id: serviceFeesOption.id as string})
            return response.cart;
        }
    }

    const signIn = () => {
        localStorage.setItem(INITIATED_AUTH_FROM_PATH, router.asPath)
        router.push((`${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}/mct/login/customer`))
    }

    useEffect(() => {
        if (!cartId) return;
        addServiceChargeShippingMethod().then(cart => {
            if (cart) {
                dispatch(replaceCart(cart))
            }
        });
    }, [cartId])

    const continueToPayment = async (e: any) => {
        dispatch(clearMessages())
        e.preventDefault()
        let emailSchema = string().email().required()
        try {
            emailSchema.validateSync(email)
        } catch (e) {
            dispatch(addError("Email address is required."))
            window.scrollTo(0, 0)
            return
        }
        await medusa.carts.update(cart.id as string, {
            email: email
        })
        await showStripeForm()
        setEmailReadOnly(true)
        setShowPaymentSection(true)
    }

    const showStripeForm = async () => {
        setLoadingPaymentSection(true)
        if (cart.payment_sessions && cart.payment_sessions.length !== 0) {
            medusa.carts.setPaymentSession(cart.id as string, {
                provider_id: 'stripe'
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
                const isStripeAvailable = cart.payment_sessions?.some((session) => session.provider_id === 'custom-stripe-provider');
                if (!isStripeAvailable) {
                    dispatch(addError("Payment provider not available."))
                    setLoadingPaymentSection(false)
                    return;
                }
                //select stripe payment session
                medusa.carts.setPaymentSession(cart.id, {
                    provider_id: 'custom-stripe-provider'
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

    if (!cart || cart.items?.length === 0) {
        return <div className="max-w-2xl mx-auto pt-16 pb-24 px-4 sm:px-6 lg:max-w-7xl lg:px-8">
            The cart is empty. <Link href={"/store/events/list"}>View events.</Link></div>
    }
    return <div className="bg-gray-50">
        <ToastContainer />
        <div className="max-w-2xl mx-auto pt-16 pb-24 px-4 sm:px-6 lg:max-w-7xl lg:px-8">
            <h2 className="sr-only">Checkout</h2>
            <form id={"payment-form"} className="lg:grid lg:grid-cols-2 lg:gap-x-12 xl:gap-x-16">
                <div className="mt-10 lg:mt-0">
                    <h2 className="text-lg font-medium text-gray-900">Order summary</h2>

                    <div className="mt-4 bg-white border border-gray-200 rounded-lg shadow-sm">
                        <h3 className="sr-only">Items in your cart</h3>
                        <ul role="list" className="divide-y divide-gray-200">
                            {cart.items?.map((item) => (
                                <li key={item.id} className="flex py-6 px-4 sm:px-6">
                                    <div className="flex-shrink-0">
                                        {item.variant.product.thumbnail && <Image alt="Product Image" src={item.variant.product.thumbnail as string} width={300} height={300} className="w-20 rounded-md" />}
                                    </div>

                                    <div className="ml-6 flex-1 flex flex-col">
                                        <div className="flex">
                                            <div className="min-w-0 flex-1">
                                                <h4 className="text-sm">
                                                    <a href={`/store/event/view/${item.variant.product.id}`} className="font-medium text-gray-700 hover:text-gray-800">
                                                        {item.variant.product.title}
                                                    </a>
                                                </h4>
                                                <p className="mt-1 text-sm text-gray-500">{toShowtime(item.variant.title)}</p>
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

                                        <div className="flex-1 pt-2 flex items-end justify-between">
                                            <p className="mt-1 text-sm font-medium text-gray-900">{formatRegionAmount(cart.region, item.unit_price)}</p>

                                            <div className="ml-4">
                                                <label htmlFor="quantity" className="sr-only">
                                                    Quantity
                                                </label>
                                                <select
                                                    id="quantity"
                                                    value={item.quantity}
                                                    onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                                                    name="quantity"
                                                    className="rounded-md border border-gray-300 text-base font-medium text-gray-700 text-left shadow-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                                >
                                                    <option value={1}>1</option>
                                                    <option value={2}>2</option>
                                                    <option value={3}>3</option>
                                                    <option value={4}>4</option>
                                                    <option value={5}>5</option>
                                                    <option value={6}>6</option>
                                                    <option value={7}>7</option>
                                                    <option value={8}>8</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                        <CartTotals cart={cart}/>
                    </div>
                </div>
                <div>
                    <div>
                        <h2 className="text-lg font-medium text-gray-900">Checkout</h2>

                        <div className="mt-4">
                            <label htmlFor="email-address" className="block text-sm font-medium text-gray-700">
                                Guest Checkout with Email Address
                            </label>
                            <div className="mt-1">
                                <input
                                    type="email"
                                    readOnly={emailReadOnly}
                                    onChange={(e) => setEmail(e.target.value)}
                                    id="email-address"
                                    value={email}
                                    name="email-address"
                                    autoComplete="email"
                                    className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                />
                            </div>
                        </div>
                        {!loggedIn && <><div className="mt-4">
                            OR
                        </div>
                            <div className="mt-4">
                                <div className="mt-1">
                                    <a onClick={signIn} href="#" className="text-white bg-[#4285F4] hover:bg-[#4285F4]/90 focus:ring-4 focus:outline-none focus:ring-[#4285F4]/50 font-medium rounded-lg text-sm px-5 py-2.5 text-center inline-flex items-center dark:focus:ring-[#4285F4]/55 mr-2 mb-2">
                                        <svg className="mr-2 -ml-1 w-4 h-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512"><path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"></path></svg>
                                        Sign In or Create Account
                                    </a>
                                </div>
                            </div></>}
                        <div className="mt-4">
                            {!showPaymentSection && <button
                                form={"payment-form"}
                                onClick={continueToPayment}
                                className="w-full bg-indigo-600 border border-transparent rounded-md shadow-sm py-3 px-4 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-50 focus:ring-indigo-500"
                            >
                                Continue to Payment
                            </button>}
                        </div>
                    </div>
                    {loadingPaymentSection && <div className="mt-10 border-t border-gray-200 pt-10">
                        <BeatLoader color="#c41141"/>
                    </div>}

                    {/* Payment */}
                    {showPaymentSection && <div className="mt-10 border-t border-gray-200 pt-10">
                        <h2 className="text-lg font-medium text-gray-900">Payment</h2>
                        <div className="mt-6 grid gap-y-6 gap-x-4">
                            {clientSecret && <Elements stripe={stripePromise} options={{
                                clientSecret
                            }}><Form email={email} total={formatRegionAmount(cart.region, cart.total)} clientSecret={clientSecret}/></Elements>}
                        </div>
                    </div>}
                </div>



            </form>
        </div>
    </div>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return <StoreLayout>{page}</StoreLayout>
}
