"use client";
import * as React from "react";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import {
  addGiftCardCode,
  addPromoCode,
  fetchCart,
  removeGiftCardCode,
  removePromoCode,
  selectCartState,
} from "@store/cart-slice";
import { useAppDispatch } from "@store/store";
import Link from "next/link";
import CartTotals from "@components/cart-totals";
import { createViewCartPayload, sendGaEvent } from "@utils/google-analytics";
import { Cart } from "@medusajs/medusa";
import Head from "next/head";
import { useRouter, useSearchParams } from "next/navigation";
import { ReadonlyURLSearchParams } from "next/dist/client/components/navigation";
import CustomerFieldsForCheckout from "@components/forms/customer-fields-for-checkout";
import CartItems from "@components/cart-items";
import { addError, clearMessages } from "@store/messages-slice";
import { scrollToTop } from "@utils/scroll-to-top";
import { isApiError } from "@guards/isApiError";
import { throwIfError, toastWarning } from "@utils/display-errors";
import { FaCircleNotch } from "react-icons/fa";
import { Product } from "@models/models";
import slugify from "slugify";
import { useErrorHandler } from "@hooks/error-handler";
import toast from "react-hot-toast";
import { useDocumentTitle } from "usehooks-ts";
import CancelCart from "@components/cancel-cart";

export type CartCustomerValues = {
  firstName: string;
  lastName: string;
  email: string;
  termsOfService: boolean;
  marketing: boolean;
  additionalFieldIds?: string[];
  additionalFieldValues?: string[];
};
export default function Page() {
  useDocumentTitle("Cart: Jump Comedy");
  const router = useRouter();
  const searchParams = useSearchParams() as ReadonlyURLSearchParams;
  const cartId = searchParams.get("cartId");
  const cart = useSelector(selectCartState) as Cart;
  const [showGiftCardForm, setShowGiftCardForm] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [giftCardCode, setGiftCardCode] = useState("");
  const [viewCartEventSent, setViewCartEventSent] = useState(false);
  const [applyPromoCodeLoadingIndicator, setApplyPromoCodeLoadingIndicator] =
    useState(false);
  const [applyGiftCardLoadingIndicator, setApplyGiftCardLoadingIndicator] =
    useState(false);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (cartId) {
      localStorage.setItem("cartId", cartId as string);
      dispatch(fetchCart());
    }
  }, [cartId, dispatch]);

  const customerFieldValidationHandler = (e: any) => {
    dispatch(addError(e.errors));
    scrollToTop();
  };

  const paymentSessionErrorHandler = (str: any) => {
    dispatch(addError(str));
    scrollToTop();
  };

  const preContinueToPaymentHook = () => {
    dispatch(clearMessages());
  };

  const applyPromoCode = useErrorHandler(
    async (e: any) => {
      setApplyPromoCodeLoadingIndicator(true);
      e.preventDefault();
      if (promoCode.trim() !== "") {
        throwIfError(
          await dispatch(
            addPromoCode({ discountCode: promoCode.trim(), cartId: cart.id }),
          ),
        );
      } else {
        throw Error("Please enter a promo code.");
      }
      setApplyPromoCodeLoadingIndicator(false);
    },
    {
      successMessage: "Promo Code Applied",
      onErrorHandler: () => setApplyPromoCodeLoadingIndicator(false),
    },
  );

  const applyGiftCardCode = async (e: any) => {
    setApplyGiftCardLoadingIndicator(true);
    e.preventDefault();
    if (giftCardCode.trim() !== "") {
      const result = await dispatch(
        addGiftCardCode({ giftCardCode: giftCardCode.trim(), cartId: cart.id }),
      );
      if (!result.payload) {
        toast.error("Could not apply gift card");
      } else {
        toast.success("Gift card applied");
      }
    }
    setApplyGiftCardLoadingIndicator(false);
  };

  const onSuccess = (cart: Cart) => {
    const productIds = cart.items.map((i) => i.variant.product_id).join(",");
    const variantIds = cart.items.map((i) => i.variant_id).join(",");
    const accountNames = encodeURIComponent(
      slugify(
        cart.items
          .map((i) => (i.variant.product as Product).account.name)
          .join(","),
        { strict: true },
      )?.toLowerCase(),
    );
    const productTitles = encodeURIComponent(
      cart.items.map((i) => (i.variant.product as Product).handle).join(","),
    );
    router.push(
      `/store/order/complete/${cart.id}?pid=${productIds}&vid=${variantIds}&content_id=${productIds}|${variantIds}|${accountNames}&productTitles=${productTitles}`,
    );
  };

  const removeDiscount = async (code: string) => {
    if (code.trim() !== "") {
      const result = await dispatch(
        removePromoCode({ discountCode: code, cartId: cart.id }),
      );
      if (!result.payload) {
        toast.error("Could not remove promo code");
      } else {
        toast.success("Promo code removed");
      }
    }
  };

  const removeGiftCard = async (code: string) => {
    if (code.trim() !== "") {
      const result = await dispatch(removeGiftCardCode(cart.id));
      if (!result.payload) {
        toast.error("Could not remove gift card");
      } else {
        toast.success("Gift card removed");
      }
    }
  };

  useEffect(() => {
    if (cart && cart.region && !viewCartEventSent) {
      sendGaEvent("view_cart", createViewCartPayload(cart as Cart));
      setViewCartEventSent(true);
    }
  }, [cart, viewCartEventSent]);

  const updateQuantity = async (result: any) => {
    if (isApiError(result.payload)) {
      toastWarning(result.payload);
      return;
    }
    toast.success("Quantity updated");
  };
  const deleteLineItem = async () => {
    toast.success("Item removed from cart");
  };

  const head = (
    <Head>
      <title>Cart - Jump Comedy</title>
    </Head>
  );

  if (!cart || cart.items?.length === 0) {
    return (
      <div className="max-w-2xl mx-auto pt-16 pb-24 px-4 sm:px-6 lg:max-w-7xl lg:px-8">
        {head}
        The cart is empty.{" "}
        <Link className={"link"} href={"/store/events/list"}>
          Check out other shows
        </Link>
        .
      </div>
    );
  }
  return (
    <div className="bg-gray-50 text-black">
      {head}
      <div className="max-w-2xl mx-auto pt-16 pb-24 px-4 sm:px-6 lg:max-w-7xl lg:px-8">
        <h2 className="sr-only">Checkout</h2>
        <div className="lg:grid lg:grid-cols-2 lg:gap-x-12 xl:gap-x-16">
          <div className="mt-10 lg:mt-0">
            <h2 className="text-lg font-medium text-gray-900">Order summary</h2>
            <CancelCart />
            <div className="mt-4 bg-white border border-gray-200 rounded-lg shadow-sm">
              <h3 className="sr-only">Items in your cart</h3>
              <CartItems
                deleteLineItem={deleteLineItem}
                updateQuantity={updateQuantity}
              />
              <CartTotals
                onRemoveGiftCard={(code: string) => removeGiftCard(code)}
                onRemoveDiscount={(code: string) => removeDiscount(code)}
                cart={cart}
              />
              <>
                {!cart.payment_session && (
                  <ul role="list" className="divide-y divide-gray-200">
                    <li className={"flex py-6 px-4 sm:px-6 items-end"}>
                      <div className={"flex flex-col gap-y-1"}>
                        <p className={"text-sm"}>
                          Enter Promo Code and click Apply
                        </p>
                        <input
                          type={"text"}
                          placeholder={"Enter code"}
                          className={"w-full input input-bordered"}
                          onChange={(e) => setPromoCode(e.target.value)}
                        />
                      </div>
                      {applyPromoCodeLoadingIndicator ? (
                        <div className={"flex items-center h-12 ml-4"}>
                          <FaCircleNotch className={"fa-spin h-6 w-6"} />
                        </div>
                      ) : (
                        <button
                          className={"ml-2 btn btn-md"}
                          onClick={applyPromoCode}
                        >
                          Apply
                        </button>
                      )}
                    </li>
                    {!showGiftCardForm && (
                      <li className={"flex py-6 px-4 sm:px-6"}>
                        <a
                          href={"#"}
                          onClick={(e: any) => {
                            e.preventDefault();
                            setShowGiftCardForm(true);
                          }}
                        >
                          Have a gift card or pass?
                        </a>
                      </li>
                    )}
                    {showGiftCardForm && (
                      <li className={"flex py-6 px-4 sm:px-6"}>
                        <input
                          type={"text"}
                          className={"input input-bordered"}
                          onChange={(e) => setGiftCardCode(e.target.value)}
                        />{" "}
                        <button className={"ml-2"} onClick={applyGiftCardCode}>
                          {applyGiftCardLoadingIndicator ? (
                            <FaCircleNotch className={"fa-spin h-5 w-5"} />
                          ) : (
                            <div>Apply Gift Card/Pass</div>
                          )}
                        </button>
                      </li>
                    )}
                  </ul>
                )}
              </>
            </div>
          </div>
          <div>
            <div>
              <div className={"flex flex-col"}>
                <h2 className="text-lg font-medium text-gray-900 mt-4 md:mt-0">
                  Checkout
                </h2>
                <div className={"text-xs"}>
                  Fields marked as{" "}
                  <sup className={"font-bold text-md text-red-600"}>*</sup> are
                  required
                </div>
              </div>
              <CustomerFieldsForCheckout
                onSuccessCallback={() => onSuccess(structuredClone(cart))}
                preContinueToPaymentHook={preContinueToPaymentHook}
                customerFieldValidationHandler={customerFieldValidationHandler}
                paymentSessionErrorHandler={paymentSessionErrorHandler}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
