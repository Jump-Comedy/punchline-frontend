"use client";
import { Form, Formik } from "formik";
import { CartCustomerValues } from "@app/b/[domain]/store/cart/page";
import { usePathname } from "next/navigation";
import { BeatLoader } from "react-spinners";
import { Elements } from "@stripe/react-stripe-js";
import { Stripe } from "@stripe/stripe-js";
import StripePaymentForm from "../Form";
import { formatRegionAmount } from "@utils/price";
import {
  getStripePaymentProviderId,
  loadStripeByRegion,
} from "@utils/load-stripe";
import React, { useEffect, useState } from "react";
import { createCustomer, validateCustomerCartFields } from "@utils/cart";
import {
  createBeginCheckoutPayload,
  sendGaEvent,
} from "@utils/google-analytics";
import { Cart } from "@medusajs/medusa";
import { completeCart, replaceCart, selectCartState } from "@store/cart-slice";
import { useMedusa } from "@hooks/medusa";
import { useAppDispatch } from "@store/store";
import { useSelector } from "react-redux";
import useCustomerInfoValues from "../../hooks/customer-info-values";
import CustomerPersonalInfoFields from "../customer-personal-info-fields";
import { MarketingStrategy, PosStatus, Product } from "@models/models";
import useLocationInfo from "../../hooks/location-info";
import { usePosLocation } from "@hooks/pos-context";
import {
  useGetPosCartStatusMutation,
  useSendPaymentPromptToPosMutation,
  useSimulatePaymentMutation,
} from "@store/apiSlice";
import { selectPosCardReader } from "@store/pos-slice";
import { usePostHog } from "posthog-js/react";
import {
  getAdditionalCheckoutFields,
  uniqueAdditionalCheckoutFields,
} from "@utils/additional-field-validator";
import { Message } from "@components/message";
import PaypalForm from "@components/paypal";
import { useFeatureFlagEnabled } from "posthog-js/react";

const stripePromise = loadStripeByRegion();
type CustomerFieldsForCheckoutProps = {
  customerFieldValidationHandler?: (error: any) => void;
  paymentSessionErrorHandler?: (error: any) => void;
  preContinueToPaymentHook?: () => void;
  onSuccessCallback?: (cartId: string) => void;
};

export default function CustomerFieldsForCheckout({
  preContinueToPaymentHook,
  customerFieldValidationHandler,
  paymentSessionErrorHandler,
  onSuccessCallback,
}: CustomerFieldsForCheckoutProps) {
  const posLocation = usePosLocation();
  const cardReader = useSelector(selectPosCardReader);
  const pathname = usePathname();
  const [showPaymentSection, setShowPaymentSection] = useState(false);
  const [clientSecret, setClientSecret] = useState<string>();
  const [loadingPaymentSection, setLoadingPaymentSection] = useState(false);
  const { medusa } = useMedusa();
  const dispatch = useAppDispatch();
  const cart = useSelector(selectCartState) as Cart;
  const { customerInfoInitialValues, loggedIn } = useCustomerInfoValues();
  const locationInfo = useLocationInfo();
  const [sendPaymentPromptToPos] = useSendPaymentPromptToPosMutation();
  const [simulatePayment] = useSimulatePaymentMutation();
  const [getPosCartStatus] = useGetPosCartStatusMutation();
  const [posStatus, setPosStatus] = useState<PosStatus>();
  const [intervalId, setIntervalId] = useState<any>();
  const posthog = usePostHog();
  const [paymentMethod, setPaymentMethod] = useState<string>("stripe");
  const paypalEnabled = useFeatureFlagEnabled("paypal_enabled");

  const [storeUrl, setStoreUrl] = useState("");
  useEffect(() => {
    setStoreUrl(`${window.location.protocol}//${window.location.hostname}`);
  }, []);

  const sendToPos = async (cartId: string) => {
    const posStatus = await sendPaymentPromptToPos(cartId).unwrap();
    setPosStatus(posStatus);
    const intervalId = setInterval(async () => {
      const status = await getPosCartStatus(cartId).unwrap();
      setPosStatus(status);
      if (status.paymentStatus === "completed") {
        clearInterval(intervalId);
        setIntervalId(undefined);
        await dispatch(completeCart(cartId));
        if (onSuccessCallback) {
          onSuccessCallback(cartId);
        }
        return;
      }
    }, 3000);
    setIntervalId(intervalId);
  };

  const simulatePaymentHandler = async (readerId: string) => {
    await simulatePayment(readerId);
  };

  const showMarketingOptIn = (cart: Cart) => {
    return cart.items
      .map((i) => (i.variant.product as Product).account.marketingStrategy)
      .some((s) => s === MarketingStrategy.OPT_IN.toString());
  };

  const continueToPayment = async (values: CartCustomerValues) => {
    setLoadingPaymentSection(true);
    if (preContinueToPaymentHook) {
      preContinueToPaymentHook();
    }
    let additionalCheckoutFields;
    try {
      validateCustomerCartFields(values);
      additionalCheckoutFields = getAdditionalCheckoutFields(
        cart,
        values as any,
      );
    } catch (e: any) {
      if (customerFieldValidationHandler) {
        customerFieldValidationHandler(e);
        setLoadingPaymentSection(false);
        return;
      }
      setLoadingPaymentSection(false);
      throw e;
    }
    await medusa.carts.update(cart.id, {
      context: {
        additionalCheckoutFields,
        locationInfo: locationInfo ? locationInfo : {},
        marketing: values.marketing ? true : false,
        posPaymentStatus: posLocation ? "waiting" : undefined,
        posLocation: posLocation ? posLocation : undefined,
        posCardReaderId: cardReader ? cardReader?.id : undefined,
      },
    });
    if (!loggedIn) {
      try {
        const customerId = await createCustomer(values, cart.id, medusa);
        if (customerId) {
          posthog.identify(customerId, { email: values.email });
        }
      } catch (e: any) {
        await medusa.carts.update(cart.id, {
          email: values.email,
        });
        posthog.identify(cart.email, { email: cart.email });
      }
    }
    sendGaEvent("begin_checkout", createBeginCheckoutPayload(cart as Cart));
    if (cart.total !== 0) {
      await initializePaymentSessions();
      if (!posLocation) {
        setShowPaymentSection(true);
      }
    } else {
      const cartId = cart.id;
      setLoadingPaymentSection(true);
      await dispatch(completeCart(cartId));
      if (onSuccessCallback) {
        onSuccessCallback(cartId);
      }
      setLoadingPaymentSection(false);
    }
  };

  const initializePaymentSessions = async () => {
    setLoadingPaymentSection(true);
    if (cart.payment_sessions && cart.payment_sessions.length !== 0) {
      medusa.carts
        .setPaymentSession(cart.id as string, {
          provider_id:
            paymentMethod === "paypal"
              ? "paypal"
              : getStripePaymentProviderId(),
        })
        .then(async ({ cart }) => {
          if (paymentMethod === "stripe") {
            setClientSecret(cart.payment_session?.data.client_secret as string);
          }
          await dispatch(replaceCart(cart));
          if (posLocation) {
            await sendToPos(cart.id);
          }
          setLoadingPaymentSection(false);
        })
        .catch((e) => {
          if (paymentSessionErrorHandler) {
            paymentSessionErrorHandler(
              "Could not set payment session after one was found. " + e,
            );
          }
          setLoadingPaymentSection(false);
        });
      return;
    }
    medusa.carts
      .createPaymentSessions(cart.id as string)
      .then(({ cart }) => {
        //check if stripe is selected
        const isStripeAvailable = cart.payment_sessions?.some(
          (session) => session.provider_id === getStripePaymentProviderId(),
        );
        if (!isStripeAvailable) {
          if (paymentSessionErrorHandler) {
            paymentSessionErrorHandler("Payment provider not available.");
          }
          setLoadingPaymentSection(false);
          return;
        }
        //select stripe payment session
        medusa.carts
          .setPaymentSession(cart.id, {
            provider_id:
              paymentMethod === "paypal"
                ? "paypal"
                : getStripePaymentProviderId(),
          })
          .then(async ({ cart }) => {
            if (paymentMethod === "stripe") {
              setClientSecret(
                cart.payment_session?.data.client_secret as string,
              );
            }
            await dispatch(replaceCart(cart));
            if (posLocation) {
              await sendToPos(cart.id);
            }
            setLoadingPaymentSection(false);
          })
          .catch((e: any) => {
            if (paymentSessionErrorHandler) {
              paymentSessionErrorHandler(
                "Could not set payment session after one was created. " +
                  e.toString(),
              );
            }
            setLoadingPaymentSection(false);
          });
      })
      .catch((e: any) => {
        if (paymentSessionErrorHandler) {
          paymentSessionErrorHandler(
            "Could not create a payment session. " + e.toString(),
          );
        }
        setLoadingPaymentSection(false);
      });
  };

  return (
    <>
      <Formik
        enableReinitialize={true}
        initialValues={customerInfoInitialValues}
        onSubmit={continueToPayment}
      >
        {(props) => (
          <Form>
            <CustomerPersonalInfoFields
              additionalCheckoutFields={uniqueAdditionalCheckoutFields(cart)}
              marketingOptIn={showMarketingOptIn(cart)}
              enableCustomerLogin={true}
              storeUrl={storeUrl}
              loggedIn={loggedIn}
              props={props}
              pathname={pathname}
            />
            {!showPaymentSection && !loadingPaymentSection && (
              <div className="mt-4">
                {cart.items.filter(
                  (i) => i.variant.product.status !== "published",
                ).length === 0 ? (
                  <div className={"flex flex-col gap-y-4"}>
                    {paypalEnabled && (
                      <div className={"flex  justify-center gap-x-4"}>
                        <div className={"flex gap-x-2"}>
                          <input
                            onChange={(e) => {
                              if (e.target.checked) {
                                setPaymentMethod(e.target.value);
                              }
                            }}
                            name={"payment_method"}
                            className={"radio"}
                            type={"radio"}
                            defaultChecked={true}
                            value={"stripe"}
                          />
                          <div>Credit Card</div>
                        </div>
                        <div className={"flex gap-x-2"}>
                          <input
                            onChange={(e) => {
                              if (e.target.checked) {
                                setPaymentMethod(e.target.value);
                              }
                            }}
                            className={"radio"}
                            name={"payment_method"}
                            type={"radio"}
                            value={"paypal"}
                          />
                          <div>PayPal</div>
                        </div>
                      </div>
                    )}
                    <button type={"submit"} className="btn btn-primary w-full">
                      {cart.total !== 0
                        ? "Continue to Payment"
                        : "Confirm Order"}
                    </button>
                  </div>
                ) : (
                  <div>
                    <Message
                      title={"Draft Products in Cart"}
                      message={
                        "You have added products to your cart that are not published."
                      }
                      type={"warning"}
                    />
                  </div>
                )}
              </div>
            )}
          </Form>
        )}
      </Formik>

      {loadingPaymentSection && (
        <div className="mt-10 border-t border-gray-200 pt-10">
          <BeatLoader color="#c41141" />
        </div>
      )}

      {/* Payment */}
      {showPaymentSection && paymentMethod === "stripe" && (
        <form id={"payment-form"}>
          <div className="mt-10 border-t border-gray-200 pt-10">
            <h2 className="text-lg font-medium text-gray-900">Payment</h2>
            <div className="mt-6 grid gap-y-6 gap-x-4">
              {clientSecret && (
                <Elements
                  stripe={stripePromise as unknown as Stripe}
                  options={{
                    clientSecret,
                  }}
                >
                  <StripePaymentForm
                    onSuccessCallback={onSuccessCallback}
                    customerValues={customerInfoInitialValues}
                    total={formatRegionAmount(cart.region, cart.total)}
                    clientSecret={clientSecret}
                  />
                </Elements>
              )}
            </div>
          </div>
        </form>
      )}
      {showPaymentSection && paymentMethod === "paypal" && <PaypalForm />}
      {posStatus && (
        <dialog className="modal modal-open">
          <div className="modal-box h-96 w-full flex flex-col gap-y-4 justify-between">
            <div className={"flex flex-col gap-y-4"}>
              <div className={"flex flex-col gap"}>
                <div className="font-bold text-lg">
                  {posStatus.paymentStatus === "waiting" && (
                    <div>Waiting for customer</div>
                  )}
                  {posStatus.paymentStatus === "completed" && (
                    <div>Transaction complete, redirecting...</div>
                  )}
                </div>
              </div>
              <div className={"text-center flex flex-col gap-y-4"}>
                <button
                  type={"button"}
                  className={"btn btn-error btn-lg"}
                  onClick={() => {
                    setPosStatus(undefined);
                    clearInterval(intervalId);
                  }}
                >
                  Cancel
                </button>
                {process.env.NODE_ENV === "development" && (
                  <button
                    type={"button"}
                    className={"btn btn-primary btn-lg"}
                    onClick={() =>
                      simulatePaymentHandler(posStatus.cardReaderId)
                    }
                  >
                    Simulate Payment
                  </button>
                )}
              </div>
            </div>
            <div className={"text-gray-500 text-xs"}>
              Card Reader ID: {posStatus.cardReaderLabel}
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}
