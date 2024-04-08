"use client";
import { CityName } from "./city-name";
import { Cart } from "@medusajs/medusa";
import { Product, ProductVariant } from "@models/models";
import { Venue } from "./venue";
import { Participants } from "./participants";
import { toast, ToastContainer } from "react-toastify";
import AnalyticsCodeSnippet from "./analytics-code";
import React, { useCallback, useEffect, useState } from "react";
import { addLineItemToCart, replaceCart } from "../store/cart-slice";
import { toastOptions } from "@utils/toast-options";
import { createAddToCartPayload, sendGaEvent } from "@utils/google-analytics";
import { useAppDispatch } from "@store/store";
import { useRouter } from "next/navigation";
import ProductVariantOptions from "./product-variant-options";
import ProductQuantitySelector from "./product-quantity-selector";
import ProductThumbnail from "./product-thumbnail";
import {
  firstVariantCanBeAddedToCart,
  formatAvailableDate,
  isAvailableForSale,
} from "@utils/event-display-helpers";
import { isApiError } from "@guards/isApiError";
import { toastWarning } from "@utils/display-errors";
import ProductContentBlocks from "./product-content-blocks";
import dayjs from "dayjs";
import { Message } from "./message";
import Link from "next/link";
import NotifyWhenProductAvailableForm from "./notify-when-product-available-form";
import { useCart } from "@hooks/cart";
import { usePostHog } from "posthog-js/react";
import { FaSpinner } from "react-icons/fa";
import MoreFromCategoryLink from "@components/more-from-category-link";

dayjs.extend(require("dayjs/plugin/utc"));
dayjs.extend(require("dayjs/plugin/timezone"));
dayjs.extend(require("dayjs/plugin/isSameOrAfter"));
export default function ProductDetail({ product }: { product: Product }) {
  const cart = useCart();
  const router = useRouter();
  const [showAddToBag, setShowAddToBag] = useState<boolean | undefined>();
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>();
  const [loadingAddToCart, setLoadingAddToCart] = useState(false);
  const dispatch = useAppDispatch();
  const [selectedQuantity, setSelectedQuantity] = useState<number>(2);
  const [availableForSale, setIsAvailableForSale] = useState(false);
  const [hasPricesForCartRegion, setHasPricesForCartRegion] =
    useState<boolean>();
  const posthog = usePostHog();

  useEffect(() => {
    if (!cart?.region?.currency_code || !posthog) return;
    const cartCurrency = cart.region.currency_code;
    const productCurrencies = product.variants.flatMap((v) =>
      v.prices.map((p) => p.currency_code),
    );
    setHasPricesForCartRegion(productCurrencies.includes(cartCurrency));
  }, [cart, product]);

  useEffect(() => {
    if (!posthog) return;
    posthog.capture("product_page_viewed", {
      custom: {
        productId: product.id,
        accountId: product.account.id,
        productHandle: product.handle,
      },
    });
  }, [posthog]);

  const addToCart = async (action: string) => {
    if (!cart) return;
    setLoadingAddToCart(true);
    const lineItem = {
      variant_id: selectedVariant?.id as string,
      quantity: selectedQuantity,
    };
    const result = await dispatch(
      addLineItemToCart({ ...lineItem, cartId: cart.id as string }),
    );
    if (isApiError(result.payload)) {
      toastWarning(result.payload);
    } else {
      sendGaEvent(
        "add_to_cart",
        createAddToCartPayload(result.payload as Cart, selectedVariant?.id),
      );
      if (selectedVariant?.seatingChart) {
        dispatch(replaceCart(result.payload));
        setLoadingAddToCart(false);
        return;
      }
      if (action === "checkout") {
        toast.success("Tickets added to cart!", toastOptions);
        router.push("/store/cart");
      } else {
        toast.success("Tickets added to cart!", toastOptions);
      }
    }
    setLoadingAddToCart(false);
  };

  const setVariantId = useCallback(
    (variantId: string) => {
      setSelectedVariant(
        product.activeVariants.find((v) => v.id === variantId),
      );
      const hasInventory = product.activeVariants.find(
        (v) =>
          v.id === variantId &&
          (v.inventory_quantity != 0 || product.is_giftcard),
      );
      setShowAddToBag(hasInventory !== undefined);
    },
    [product],
  );

  useEffect(() => {
    if (product.activeVariants.length !== 0) {
      setVariantId(product.activeVariants[0].id as string);
    }
    setIsAvailableForSale(isAvailableForSale(product));
    setShowAddToBag(firstVariantCanBeAddedToCart(product));
  }, [product, setVariantId]);

  if (product === undefined || hasPricesForCartRegion === undefined)
    return <></>;
  return (
    <>
      <div className="bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:gap-x-8">
          <div className="lg:max-w-lg lg:self-auto">
            <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              {product.title}
            </h1>
            {!product.is_giftcard && !availableForSale && (
              <div className={"mt-10"}>
                <Message
                  message={`This item is available for sale on ${formatAvailableDate(product)}`}
                  type={"success"}
                  title={"Availability"}
                />
                <NotifyWhenProductAvailableForm productId={product.id} />
              </div>
            )}

            <section aria-labelledby="information-heading" className="mt-4">
              <h2 id="information-heading" className="sr-only">
                {product.description}
              </h2>
              <div className="mt-4 space-y-6">
                <p
                  className="text-base text-gray-500"
                  style={{ whiteSpace: "pre-wrap" }}
                >
                  {product.description}
                </p>
              </div>
            </section>
          </div>

          {/* Product image */}
          <div className="mt-10 lg:mt-0 lg:col-start-2 lg:row-span-2">
            <div className="aspect-h-1 rounded-lg overflow-hidden">
              {!product.is_giftcard && (
                <CityName venue={product.venueArrangement.venue} />
              )}
              <ProductThumbnail product={product} />
              {!product.is_giftcard && (
                <div className={"hidden md:block mt-4"}>
                  <MoreFromCategoryLink categories={product.categories} />
                  <Venue venue={product.venueArrangement.venue} />
                </div>
              )}
            </div>
          </div>

          {/* Product form */}
          <div className="mt-10">
            <section aria-labelledby="options-heading">
              {hasPricesForCartRegion ? (
                <form>
                  <div className="sm:flex sm:justify-between">
                    <ProductVariantOptions
                      product={product}
                      setVariantId={(variantId) => setVariantId(variantId)}
                    />
                  </div>
                  {availableForSale && (
                    <>
                      {product.externalOrderUrl ? (
                        <div className={"mt-10"}>
                          <Link
                            href={product.externalOrderUrl}
                            className={"mb-5 btn btn-secondary btn-block"}
                          >
                            Click Here to Purchase Tickets for This Event
                          </Link>
                        </div>
                      ) : (
                        <>
                          <div className={"mt-4"}>
                            <ProductQuantitySelector
                              setSelectedQuantity={(quantity) =>
                                setSelectedQuantity(quantity)
                              }
                            />
                          </div>
                          <div className="mt-10 h-14">
                            {!loadingAddToCart && showAddToBag && (
                              <div className={"flex flex-col items-center"}>
                                <button
                                  onClick={() => addToCart("checkout")}
                                  disabled={loadingAddToCart}
                                  className="mb-3 btn btn-primary btn-block"
                                  type={"button"}
                                >
                                  Add to Cart & Checkout
                                </button>
                                <button
                                  onClick={() => addToCart("")}
                                  disabled={loadingAddToCart}
                                  className="mb-3 link"
                                  type={"button"}
                                >
                                  Add to Cart & Keep Shopping
                                </button>
                              </div>
                            )}
                            {loadingAddToCart && (
                              <div
                                className={
                                  "flex items-center place-content-center"
                                }
                              >
                                <FaSpinner className={"fa-spin text-xl"} />
                              </div>
                            )}

                            {!showAddToBag && (
                              <button
                                disabled={true}
                                className="mb-5  btn ghost btn-block"
                              >
                                Add to Cart
                              </button>
                            )}
                          </div>
                        </>
                      )}
                    </>
                  )}
                </form>
              ) : (
                <Message
                  message={
                    "There are no prices for this country. Try changing the country in the top-left corner by clicking on the flag."
                  }
                  title={"No Prices for Country"}
                  type={"warning"}
                />
              )}

              <div className="mt-10">
                <Participants
                  variantParticipants={selectedVariant?.variantParticipants}
                />
              </div>
              <div className="mt-8">
                {!product.is_giftcard && (
                  <div className={"md:hidden"}>
                    <MoreFromCategoryLink categories={product.categories} />
                    <Venue venue={product.venueArrangement.venue} />
                  </div>
                )}
                <div className={"mt-8"}>
                  <ProductContentBlocks
                    cards={product.productContentBlocks.map(
                      (pcb) => pcb.contentBlock,
                    )}
                  />
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
      <ToastContainer />
      <AnalyticsCodeSnippet entity={product.account} />
    </>
  );
}
