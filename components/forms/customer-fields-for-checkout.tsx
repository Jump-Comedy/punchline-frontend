"use client"
import {Form, Formik} from "formik";
import {TextInput} from "./text-input";
import Link from "next/link";
import {CartCustomerValues} from "../../app/store/cart/page";
import {usePathname} from "next/navigation";
import {BeatLoader} from "react-spinners";
import {Elements} from "@stripe/react-stripe-js";
import {Stripe} from "@stripe/stripe-js";
import StripePaymentForm from "../Form";
import {formatRegionAmount} from "../../utils/price";
import {getStripePaymentProviderId, loadStripeByRegion} from "../../utils/load-stripe";
import {useState} from "react";
import {createCustomer, validateCustomerCartFields} from "../../utils/cart";
import {createBeginCheckoutPayload, sendGaEvent} from "../../utils/google-analytics";
import {Cart} from "@medusajs/medusa";
import {replaceCart, selectCartState} from "../../store/cart-slice";
import {useMedusa} from "../../hooks/medusa";
import {useAppDispatch} from "../../store/store";
import {useSelector} from "react-redux";
import useCustomerInfoValues from "../../hooks/customer-info-values";
import {addError} from "../../store/messages-slice";

const stripePromise = loadStripeByRegion()
type CustomerFieldsForCheckoutProps = {
    customerFieldValidationHandler?: (error: any) => void
    paymentSessionErrorHandler?: (error: any) => void
    preContinueToPaymentHook?: () => void
    onSuccessCallback?: (cartId: string) => void
}

export default function CustomerFieldsForCheckout({preContinueToPaymentHook, customerFieldValidationHandler, paymentSessionErrorHandler, onSuccessCallback}: CustomerFieldsForCheckoutProps) {
    const pathname = usePathname()
    const [showPaymentSection, setShowPaymentSection] = useState(false);
    const [clientSecret, setClientSecret] = useState<string>()
    const [loadingPaymentSection, setLoadingPaymentSection] = useState(false)
    const {medusa} = useMedusa()
    const dispatch = useAppDispatch()
    const cart = useSelector(selectCartState) as Cart;
    const {customerInfoInitialValues, loggedIn} = useCustomerInfoValues()


    const continueToPayment = async (values: CartCustomerValues) => {
        if (preContinueToPaymentHook) {
            preContinueToPaymentHook()
        }
        try {
            validateCustomerCartFields(values)
        } catch (e: any) {
            if (customerFieldValidationHandler) {
                customerFieldValidationHandler(e)
                return
            }
        }
        if (!loggedIn) {
            try {
                await createCustomer(values, cart.id, medusa)
            } catch (e: any) {
                dispatch(addError("A customer with this email already exists. Please login."))
                return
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
                if (paymentSessionErrorHandler) {
                    paymentSessionErrorHandler("Could not set payment session after one was found. " + e)
                }
                setLoadingPaymentSection(false)
            })
            return;
        }
        medusa.carts.createPaymentSessions(cart.id as string)
            .then(({cart}) => {
                //check if stripe is selected
                const isStripeAvailable = cart.payment_sessions?.some((session) => session.provider_id === getStripePaymentProviderId());
                if (!isStripeAvailable) {
                    if (paymentSessionErrorHandler) {
                        paymentSessionErrorHandler("Payment provider not available.")
                    }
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
                    if (paymentSessionErrorHandler) {
                        paymentSessionErrorHandler("Could not set payment session after one was created. " + e.toString())
                    }
                    setLoadingPaymentSection(false)
                })
            }).catch((e: any) => {
                if (paymentSessionErrorHandler) {
                    paymentSessionErrorHandler("Could not create a payment session. " + e.toString())
                }
                setLoadingPaymentSection(false)
        })
    }

    return <><Formik enableReinitialize={true} initialValues={customerInfoInitialValues} onSubmit={continueToPayment}>{props => <Form>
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
                    <Link target={"_top"} href={`${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}/mct/login/customer?returnTo=/${pathname}`} className="btn-link a-sign-in-link">
                        or Sign In (social logins available)
                    </Link></div>}
            </div>
        </div>
        {!showPaymentSection && <div className="mt-4">
            <button
                type={"submit"}
                className="w-full bg-indigo-600 border border-transparent rounded-md shadow-sm py-3 px-4 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-50 focus:ring-indigo-500"
            >
                Continue to Payment
            </button>
        </div>}
    </Form>}</Formik>

        {loadingPaymentSection && <div className="mt-10 border-t border-gray-200 pt-10">
            <BeatLoader color="#c41141"/>
        </div>}

        {/* Payment */}
        {showPaymentSection && <form id={"payment-form"}><div className="mt-10 border-t border-gray-200 pt-10">
            <h2 className="text-lg font-medium text-gray-900">Payment</h2>
            <div className="mt-6 grid gap-y-6 gap-x-4">
                {clientSecret && <Elements stripe={stripePromise as unknown as Stripe} options={{
                    clientSecret
                }}><StripePaymentForm onSuccessCallback={onSuccessCallback} customerValues={customerInfoInitialValues} total={formatRegionAmount(cart.region, cart.total)} clientSecret={clientSecret}/></Elements>}
            </div>
        </div></form>}


    </>
}