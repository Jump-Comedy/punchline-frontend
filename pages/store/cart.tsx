import {TrashIcon} from '@heroicons/react/solid'
import Medusa from "@medusajs/medusa-js";
import {loadStripe} from "@stripe/stripe-js";
import {useEffect, useState} from "react";
import {useSelector} from "react-redux";
import {
    deleteLineItemFromCart,
    replaceCart, selectCartId,
    selectCartState,
    updateLineItemQuantity
} from "../../store/cart-slice";
import {useAppDispatch} from "../../store/store";
import StoreLayout from "../../components/layout/store-layout";
import {Elements} from "@stripe/react-stripe-js";
import Form from "../../components/Form";
import Image from "next/image";
import {formatRegionAmount} from "../../utils/price";
import {addError} from "../../store/messages-slice";
import { ToastContainer, toast } from 'react-toastify';
import Link from "next/link";
import {toShowtime} from "../../utils/date";
import {Cart} from "@medusajs/medusa";
import {string} from 'yup';

const medusa = new Medusa({baseUrl: process.env.NEXT_PUBLIC_MEDUSA_BASE_URL as string, maxRetries: 3});

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY as string);
export default function Cart3() {
    const [showPaymentSection, setShowPaymentSection] = useState(false);
    const [clientSecret, setClientSecret] = useState<string>()
    const [email, setEmail] = useState<string>()
    const [emailReadOnly, setEmailReadOnly] = useState(false)

    const cart = useSelector(selectCartState);
    const cartId = useSelector(selectCartId);

    const dispatch = useAppDispatch();
    const updateQuantity = async (lineItemId: string, quantity: number) => {
        await dispatch(updateLineItemQuantity({lineItemId, quantity}))
        const cart = await addServiceChargeShippingMethod();
        if (cart) {
            dispatch(replaceCart(cart))
            toast.success('Quantity updated', {position: "bottom-center"});
        }
    }
    const deleteLineItem = async (e: any, lineItemId: string) => {
        e.preventDefault();
        await dispatch(deleteLineItemFromCart(lineItemId))
        const cart = await addServiceChargeShippingMethod();
        if (cart) {
            dispatch(replaceCart(cart))
            toast.success('Item removed from cart', {position: "bottom-center"});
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

    useEffect(() => {
        if (!cartId) return;
        addServiceChargeShippingMethod().then(cart => {
            if (cart) {
                dispatch(replaceCart(cart))
            }
        });
    }, [cartId])

    const continueToPayment = async (e: any) => {
        e.preventDefault()
        let emailSchema = string().email().required()
        try {
            emailSchema.validateSync(email)
        } catch (e) {
            dispatch(addError("Email address is required."))
            return
        }
        await medusa.carts.update(cart.id as string, {
            email: email
        })
        setEmailReadOnly(true)
        setShowPaymentSection(true)
    }

    const showStripeForm = async () => {
        if (cart.payment_sessions && cart.payment_sessions.length !== 0) {
            medusa.carts.setPaymentSession(cart.id as string, {
                provider_id: 'stripe'
            }).then(async ({cart}) => {
                setClientSecret(cart.payment_session?.data.client_secret as string);
                await dispatch(replaceCart(cart))
            }).catch((e) => {
                console.log("didn't work ", e)
            })
            return;
        }
        medusa.carts.createPaymentSessions(cart.id as string)
            .then(({cart}) => {
                //check if stripe is selected
                const isStripeAvailable = cart.payment_sessions?.some((session) => session.provider_id === 'stripe');
                if (!isStripeAvailable) {
                    return;
                }
                //select stripe payment session
                medusa.carts.setPaymentSession(cart.id, {
                    provider_id: 'stripe'
                }).then(({cart}) => {
                    setClientSecret(cart.payment_session?.data.client_secret as string);
                    dispatch(replaceCart(cart))
                }).catch(e => {
                    console.log("nope ", e)
                })
            })
    }

    if (cart && cart.items?.length === 0) {
        return <StoreLayout><div className="max-w-2xl mx-auto pt-16 pb-24 px-4 sm:px-6 lg:max-w-7xl lg:px-8">
            The cart is empty. <Link href={"/store/events/list"}>View events.</Link></div></StoreLayout>
    }
    return (
        <StoreLayout><div className="bg-gray-50">
            <ToastContainer />
            <div className="max-w-2xl mx-auto pt-16 pb-24 px-4 sm:px-6 lg:max-w-7xl lg:px-8">
                <h2 className="sr-only">Checkout</h2>
                <form id={"payment-form"} className="lg:grid lg:grid-cols-2 lg:gap-x-12 xl:gap-x-16">
                    <div className="mt-10 lg:mt-0">
                        <h2 className="text-lg font-medium text-gray-900">Order summary</h2>

                        <div className="mt-4 bg-white border border-gray-200 rounded-lg shadow-sm">
                            <h3 className="sr-only">Items in your cart</h3>
                            <ul role="list" className="divide-y divide-gray-200">
                                {cart && cart.items?.map((item) => (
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
                            <dl className="border-t border-gray-200 py-6 px-4 space-y-6 sm:px-6">
                                <div className="flex items-center justify-between">
                                    <dt className="text-sm">Subtotal</dt>
                                    <dd className="text-sm font-medium text-gray-900">{formatRegionAmount(cart.region, cart.subtotal)}</dd>
                                </div>
                                {cart.shipping_methods?.map(sm => (
                                    <> {sm.subtotal !== 0 && <div key={sm.id} className="flex items-center justify-between">
                                        <dt className="text-sm">{sm.shipping_option.name}</dt>
                                        <dd className="text-sm font-medium text-gray-900">{formatRegionAmount(cart.region, sm.subtotal)}</dd>
                                    </div>}</>
                                ))
                                }
                                <div className="flex items-center justify-between">
                                    <dt className="text-sm">Taxes</dt>
                                    <dd className="text-sm font-medium text-gray-900">{formatRegionAmount(cart.region, cart.tax_total)}</dd>
                                </div>
                                <div className="flex items-center justify-between border-t border-gray-200 pt-6">
                                    <dt className="text-base font-medium">Total</dt>
                                    <dd className="text-base font-medium text-gray-900">{formatRegionAmount(cart.region, cart.total)}</dd>
                                </div>
                            </dl>
                        </div>
                    </div>
                    <div>
                        <div>
                            <h2 className="text-lg font-medium text-gray-900">Contact information</h2>

                            <div className="mt-4">
                                <label htmlFor="email-address" className="block text-sm font-medium text-gray-700">
                                    Email address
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

                        {/* Payment */}
                        {showPaymentSection && <div className="mt-10 border-t border-gray-200 pt-10">
                            <h2 className="text-lg font-medium text-gray-900">Payment</h2>

                            <fieldset className="mt-4">
                                <legend className="sr-only">Payment type</legend>
                                <div className="space-y-4 sm:flex sm:items-center sm:space-y-0 sm:space-x-10">
                                    {[{id: 'stripe', title: 'Credit Card'}].map((paymentMethod, paymentMethodIdx) => (
                                        <div key={paymentMethod.id} className="flex items-center">
                                                <input
                                                    id={paymentMethod.id}
                                                    name="payment-type"
                                                    type="radio"
                                                    onClick={showStripeForm}
                                                    className="focus:ring-indigo-500 h-4 w-4 text-indigo-600 border-gray-300"
                                                />
                                            <label htmlFor={paymentMethod.id} className="ml-3 block text-sm font-medium text-gray-700">
                                                {paymentMethod.title}
                                            </label>
                                        </div>
                                    ))}
                                </div>
                            </fieldset>

                            <div className="mt-6 grid gap-y-6 gap-x-4">
                                {clientSecret && <Elements stripe={stripePromise} options={{
                                    clientSecret
                                }}><Form email={email} total={formatRegionAmount(cart.region, cart.total)} clientSecret={clientSecret}/></Elements>}
                            </div>
                        </div>}
                    </div>



                </form>
            </div>
        </div></StoreLayout>
    )
}
