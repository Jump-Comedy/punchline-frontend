"use client";
import { Product, ProductsByRegion, ProductVariant } from "../models/models";
import React, { useEffect, useState } from "react";
import { useRegionalProducts } from "../hooks/use-regional-products";
import Image from "next/image";
import {
  createAddToCartPayload,
  createSelectItemPayload,
  sendGaEvent,
} from "../utils/google-analytics";
import { formatAmount, formatMoneyAmount } from "../utils/price";
import { Cart, MoneyAmount } from "@medusajs/medusa";
import { getItemCount } from "../utils/cart";
import {
  consolidatedShowtimes,
  firstVariant,
} from "../utils/event-display-helpers";
import { addLineItemToCart, selectCartState } from "../store/cart-slice";
import { toast, ToastContainer } from "react-toastify";
import { toastOptions } from "../utils/toast-options";
import { useAppDispatch } from "../store/store";
import { useSelector } from "react-redux";
import CartItems from "./cart-items";
import CustomerFieldsForCheckout from "./forms/customer-fields-for-checkout";
import CartTotals from "./cart-totals";
import Link from "next/link";
import { addError, clearMessages } from "../store/messages-slice";
import { scrollToTop } from "../utils/scroll-to-top";
import Messages from "./messages";
import { Form, Formik } from "formik";
import { SelectInput } from "./forms/select-input";
import { TextInput } from "./forms/text-input";
import { toShowtimeShort } from "../utils/date";
import OrderConfirmation from "./order-confirmation";
import Button from "./forms/button";
import { FaAngleLeft, FaAngleRight, FaShoppingCart } from "react-icons/fa";
import Script from "next/script";

type Selections = {
  selections: Selection[];
};
type Selection = {
  quantity: number;
  variantId: string;
  selected: boolean;
  productId: string;
};
export default function EmbeddedStore({
  productsByRegion,
}: {
  productsByRegion: ProductsByRegion[];
}) {
  const products = useRegionalProducts(productsByRegion) as Product[];
  const [activeProducts, setActiveProducts] = useState<Product[]>();
  const [loadingAddToCart, setLoadingAddToCart] = useState<string>();
  const dispatch = useAppDispatch();
  const cart = useSelector(selectCartState) as Cart;
  const [checkingOut, setCheckingOut] = useState(false);
  const [initialValues, setInitialValues] = useState<Selections>({
    selections: [],
  });
  const [cartId, setCartId] = useState<string>();

  const addToCart = async (selection: Selection) => {
    setLoadingAddToCart(selection.productId);
    const lineItem = {
      variant_id: selection.variantId,
      quantity: selection.quantity,
    };
    const result = await dispatch(
      addLineItemToCart({ ...lineItem, cartId: cart.id }),
    );
    if (!result.payload) {
      toast.warning("Could not add to cart.", toastOptions);
    } else {
      sendGaEvent(
        "add_to_cart",
        createAddToCartPayload(result.payload as Cart, selection.variantId),
      );
    }
    setLoadingAddToCart("");
    setCheckingOut(true);
  };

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

  useEffect(() => {
    if (!products || products.length === 0) return;
    const activeProducts = products.filter(
      (p) => p.activeVariants.length !== 0,
    );
    setActiveProducts(activeProducts);
    const selections: Selection[] = activeProducts.map((p) => ({
      variantId: p.activeVariants[0].id,
      quantity: 2,
      selected: false,
      productId: p.id,
    }));
    setInitialValues({ selections });
  }, [products]);

  const updateQuantity = async (result: any) => {
    if (!result.payload) {
      toast.warning("Could not update quantity.", toastOptions);
      return;
    }
    toast.success("Quantity updated", toastOptions);
  };
  const deleteLineItem = async () => {
    toast.success("Item removed from cart", { ...toastOptions });
  };

  useEffect(() => {
    if (cart.items.length === 0) {
      setCheckingOut(false);
    }
  }, [cart]);
  if (!cart || !cart.region) return <div>Loading...</div>;
  return (
    <div className={"flex-col"}>
      <Script
        id={"iframe-resizer"}
        src={
          "https://cdnjs.cloudflare.com/ajax/libs/iframe-resizer/4.3.6/iframeResizer.contentWindow.min.js"
        }
      />
      <ToastContainer />
      <div
        className={"bg-gray-200 p-4 flex justify-between px-8  max-w-screen-lg"}
      >
        {!cartId && !checkingOut && getItemCount(cart) === 0 && <div></div>}

        {cartId && (
          <Button
            onClick={(e: any) => {
              setCartId(undefined);
              setCheckingOut(false);
            }}
          >
            Back to Store
          </Button>
        )}

        {!checkingOut && getItemCount(cart) !== 0 && (
          <Button
            onClick={(e: any) => {
              setCheckingOut(true);
            }}
          >
            Checkout <FaAngleRight />
          </Button>
        )}

        {checkingOut && (
          <Button
            onClick={(e: any) => {
              e.preventDefault();
              setCheckingOut(false);
            }}
          >
            <FaAngleLeft /> Back to Store
          </Button>
        )}

        {getItemCount(cart) !== 0 && !checkingOut && (
          <Button
            onClick={() => {
              setCheckingOut(true);
            }}
          >
            <div className={"flex gap-x-2"}>
              <div className={" text-xl"}>
                <FaShoppingCart />
              </div>
              <div>
                {`${formatAmount(cart.region.currency_code, cart.total as number)}`}
                ({getItemCount(cart)})
              </div>
            </div>
          </Button>
        )}

        {getItemCount(cart) === 0 && (
          <div className={"flex gap-x-2"}>
            <div className={"text-xl mt-1"}>
              <FaShoppingCart />
            </div>
            <div> (0) </div>
          </div>
        )}
      </div>
      <div className={"flex flex-col items-start p-4"}>
        {checkingOut && (
          <div className={"w-full max-w-screen-lg"}>
            <div className="bg-white">
              <div className={"flex flex-col gap-4 lg:flex-row p-4"}>
                <div className={"w-full"}>
                  <p className="mt-2 text-3xl font-extrabold tracking-tight sm:text-xl">
                    Checkout
                  </p>
                  <CartItems
                    deleteLineItem={deleteLineItem}
                    updateQuantity={updateQuantity}
                  />
                  <CartTotals cart={cart} />
                </div>
                <div className={"w-full"}>
                  <div>
                    <Messages />
                  </div>
                  <CustomerFieldsForCheckout
                    preContinueToPaymentHook={preContinueToPaymentHook}
                    onSuccessCallback={(cartId) => {
                      setCartId(cartId);
                    }}
                    customerFieldValidationHandler={
                      customerFieldValidationHandler
                    }
                    paymentSessionErrorHandler={paymentSessionErrorHandler}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {cartId && (
          <div className={"mb-10 pb-10 border-b border-gray-200"}>
            <OrderConfirmation cartId={cartId} />
          </div>
        )}

        <Formik
          enableReinitialize={true}
          initialValues={initialValues}
          onSubmit={(values: Selections) => {
            const selected = values.selections.find((s) => s.selected);
            if (selected) {
              addToCart(selected);
            }
            values.selections = values.selections.map((s) => ({
              ...s,
              selected: false,
            }));
          }}
        >
          {(props) => (
            <Form>
              {!checkingOut && (
                <div className={"w-full"}>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {activeProducts &&
                      activeProducts.map((product, productIndex) => (
                        <div key={product.id}>
                          {
                            <div className="group relative border border-gray-200 rounded-lg gap-2 grid grid-cols-2 overflow-hidden">
                              <div className="bg-gray-200">
                                <Image
                                  priority={true}
                                  src={product.thumbnail as string}
                                  alt={product.title}
                                  className="w-auto h-auto"
                                  width={800}
                                  height={800}
                                />
                              </div>
                              <div className="flex flex-col gap-2 pt-2">
                                <Link
                                  className={
                                    "text-xl font-bold leading-6 text-gray-900 "
                                  }
                                  href={`#`}
                                  onClick={(e) => {
                                    e.preventDefault();
                                    sendGaEvent(
                                      "select_item",
                                      createSelectItemPayload(
                                        product,
                                        "embedded-list",
                                        "embedded-list",
                                      ),
                                    );
                                    scrollToTop();
                                  }}
                                >
                                  {product.title}
                                </Link>
                                <div>
                                  {consolidatedShowtimes(product, false).map(
                                    (v) => (
                                      <p
                                        key={v}
                                        className="text-xs md:text-sm italic text-gray-500"
                                      >
                                        {v}
                                      </p>
                                    ),
                                  )}
                                </div>
                              </div>
                              <div className="col-span-2 flex-1 px-2 gap-4 flex flex-col">
                                <div className="flex gap-2">
                                  <div className={"w-16"}>
                                    <TextInput
                                      className={
                                        "pl-2 block w-full rounded-md border-0 h-10 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 text-md"
                                      }
                                      name={`selections[${productIndex}].quantity`}
                                    />
                                  </div>
                                  <div>
                                    <SelectInput
                                      className={
                                        "block w-full h-10 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-sm rounded-md"
                                      }
                                      name={`selections[${productIndex}].variantId`}
                                      optionValueField={"id"}
                                      optionDisplayField={(
                                        v: ProductVariant,
                                      ) => {
                                        if (v.inventory_quantity === 0) {
                                          return `${toShowtimeShort(v.startsAt)} (Sold Out)`;
                                        } else {
                                          return `${toShowtimeShort(v.startsAt)} (${formatMoneyAmount(firstVariant(product.activeVariants)?.prices[0] as MoneyAmount)})`;
                                        }
                                      }}
                                      options={product.activeVariants}
                                    />
                                  </div>
                                </div>
                                <button
                                  onClick={() =>
                                    (props.values.selections[
                                      productIndex
                                    ].selected = true)
                                  }
                                  disabled={loadingAddToCart === product.id}
                                  type={"submit"}
                                  className={"mb-4 btn btn-primary"}
                                >
                                  Add to Cart
                                </button>
                              </div>
                            </div>
                          }
                        </div>
                      ))}
                  </div>
                </div>
              )}
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
