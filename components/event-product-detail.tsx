"use client";
import { CityName } from "./city-name";
import { Cart } from "@medusajs/medusa";
import { Product, ProductVariant } from "@models/models";
import { Venue } from "./venue";
import { Participants } from "./participants";
import React, { useCallback, useEffect, useState } from "react";
import {
  addLineItemToCart,
  assignRegion,
  replaceCart,
} from "@store/cart-slice";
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
import MoreFromCreatorLink from "@components/more-from-category-link";
import Image from "next/image";
import { isMobile } from "react-device-detect";
import PageViewTracker from "@components/vendors/page-view-tracker";
import CustomerReview from "@components/customer-review";
import { useLazyGetRegionsQuery } from "@store/apiSlice";
import { useMedusa } from "@hooks/medusa";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import {
  BRAND_THEME_SETTING_KEYS,
  selectBrandThemeSetting,
} from "@store/site-slice";

dayjs.extend(require("dayjs/plugin/utc"));
dayjs.extend(require("dayjs/plugin/timezone"));
dayjs.extend(require("dayjs/plugin/isSameOrAfter"));
const MOBILE_READ_MORE_WORD_COUNT_FOR_THRESHOLD_FOR = 40;
const DESKTOP_READ_MORE_WORD_COUNT_FOR_THRESHOLD_FOR = 300;
export default function EventProductDetail({ product }: { product: Product }) {
  const cart = useCart();
  const router = useRouter();
  const [showAddToBag, setShowAddToBag] = useState<boolean | undefined>();
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>();
  const [loadingAddToCart, setLoadingAddToCart] = useState(false);
  const dispatch = useAppDispatch();
  const { medusa } = useMedusa();
  const [addToCartMessageRead, setAddToCartMessageRead] = useState(false);
  const [showAddToCartMessage, setShowAddToCartMessage] = useState(false);
  const [action, setAction] = useState("");
  const [descriptionExpanded, setDescriptionExpanded] = useState(false);
  const [payWhatYouCanPrice, setPayWhatYouCanPrice] = useState<number>();
  const [getRegions] = useLazyGetRegionsQuery();
  const [descriptionCanExpand, setDescriptionCanExpand] = useState(
    product.description
      ? product.description.split(" ").length >
          (isMobile
            ? MOBILE_READ_MORE_WORD_COUNT_FOR_THRESHOLD_FOR
            : DESKTOP_READ_MORE_WORD_COUNT_FOR_THRESHOLD_FOR)
      : false,
  );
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
    const has_cart_currency = productCurrencies.includes(cartCurrency);
    if (!has_cart_currency) {
      getRegions().then(async (r) => {
        const regions = r.data;
        if (regions) {
          let found_price = false;
          for (const r of regions) {
            if (productCurrencies.includes(r.currency_code)) {
              dispatch(assignRegion(r));
              await medusa.carts.update(cart.id as string, {
                region_id: r.id,
              });
              found_price = true;
              break;
            }
          }
          setHasPricesForCartRegion(found_price);
        } else {
          setHasPricesForCartRegion(false);
        }
      });
    } else {
      setHasPricesForCartRegion(true);
    }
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

  const addToCart = async (
    action: string,
    options?: { skip_add_to_cart_message_check?: boolean },
  ) => {
    if (
      product.add_to_cart_message &&
      product.add_to_cart_message.trim() !== "" &&
      !addToCartMessageRead &&
      !options?.skip_add_to_cart_message_check
    ) {
      setShowAddToCartMessage(true);
      setAction(action);
      return;
    }
    setLoadingAddToCart(true);
    const lineItem = {
      variant_id: selectedVariant?.id as string,
      quantity: selectedQuantity,
      pay_what_you_can_price: payWhatYouCanPrice,
    };
    const result = await dispatch(
      addLineItemToCart({ ...lineItem, cartId: cart?.id as string }),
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
        toast.success("Tickets added to cart!");
        router.push("/store/cart");
      } else {
        toast.success("Tickets added to cart!");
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

  const product_detail_background_color = useSelector(
    selectBrandThemeSetting(
      BRAND_THEME_SETTING_KEYS.product_detail_background_color,
    ),
  );
  if (!product_detail_background_color) return <div>Loading...</div>;
  if (product === undefined || hasPricesForCartRegion === undefined)
    return <></>;
  return (
    <>
      <div
        style={{ backgroundColor: product_detail_background_color }}
        className={`p-2 rounded`}
      >
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:max-w-7xl lg:px-8 flex flex-col lg:flex-row lg:gap-x-8">
          <div className="lg:self-auto w-full lg:w-2/3">
            <div
              className={
                "w-full justify-between flex flex-row gap-4 lg:hidden items-center"
              }
            >
              <div
                className={
                  "font-extrabold tracking-tight  text-2xl md:text-3xl"
                }
              >
                {product.title}
              </div>
              <div className={"flex-none"}>
                {product.thumbnail && (
                  <Image
                    alt={product.title}
                    src={product.thumbnail as string}
                    priority={true}
                    width={50}
                    height={50}
                    className="rounded-xl w-full h-full object-center object-cover"
                  />
                )}
              </div>
            </div>
            <h1 className="hidden lg:block text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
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
              {product.featured_reviews.length !== 0 && (
                <div className={"flex flex-col gap-y-2"}>
                  {product.featured_reviews.map((featured_review) => (
                    <CustomerReview
                      key={featured_review.id}
                      review={featured_review.review}
                      showProductTitle={false}
                      showInCard={true}
                    />
                  ))}
                </div>
              )}
              <h2 id="information-heading" className="sr-only">
                {product.description}
              </h2>
              <div
                className={`${descriptionCanExpand && !descriptionExpanded ? `${isMobile ? "h-24" : "h-60"}  text-opacity-gradient overflow-hidden` : ""} mt-4 space-y-6`}
              >
                <div
                  style={{ whiteSpace: "pre-wrap" }}
                  dangerouslySetInnerHTML={{
                    __html: product.description as string,
                  }}
                ></div>
              </div>
              {!descriptionExpanded && descriptionCanExpand && (
                <button
                  className={"mt-2 text-center text-gray-400 text-sm w-full"}
                  onClick={() => setDescriptionExpanded(true)}
                >
                  Read More
                </button>
              )}

              <div className="mt-4">
                <section aria-labelledby="options-heading">
                  {hasPricesForCartRegion ? (
                    <form>
                      <div className="sm:flex sm:justify-between">
                        <ProductVariantOptions
                          product={product}
                          onPayWhatYouCanPriceChange={(price) =>
                            setPayWhatYouCanPrice(price)
                          }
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
                              <div className="mt-4 mb-8">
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
            </section>
          </div>

          {/* Product image */}
          <div className="mt-2 lg:mt-0 lg:col-start-2 lg:row-span-2">
            <div className="aspect-h-1 rounded-lg overflow-hidden">
              {!product.is_giftcard && (
                <CityName venue={product.venueArrangement.venue} />
              )}
              <ProductThumbnail product={product} />
              {!product.is_giftcard && (
                <div>
                  <MoreFromCreatorLink product={product} />
                  <Venue venue={product.venueArrangement.venue} />
                </div>
              )}
            </div>
          </div>

          {/* Product form */}
        </div>
      </div>
      {showAddToCartMessage && (
        <dialog className="modal modal-open">
          <div className="modal-box">
            <div className="flex flex-col items-center text-center">
              <p className="py-4 text-2xl">{product.add_to_cart_message}</p>

              <button
                className={"btn btn-primary"}
                onClick={() => {
                  setAddToCartMessageRead(true);
                  setShowAddToCartMessage(false);
                  addToCart(action, { skip_add_to_cart_message_check: true });
                }}
              >
                Acknowledge
              </button>
            </div>
          </div>
        </dialog>
      )}
      <PageViewTracker analyticsElements={product.account.analytics_elements} />
    </>
  );
}
