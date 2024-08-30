"use client";
import { Product } from "@models/models";
import React, { useState } from "react";
import ProductQuantitySelector from "./product-quantity-selector";
import ProductThumbnail from "./product-thumbnail";
import MoreFromCreatorLink from "@components/more-from-category-link";
import useCurrencyBasedCartRegionSwitcher from "@hooks/currency-based-cart-region-switcher";
import NoPricesForCountryMessage from "@components/no-prices-for-country-message";
import useAddToCart from "@hooks/add-to-cart";
import ProductDescription from "@components/product-description";
import useProductPageViewed from "@hooks/product-page-viewed";
import AddToCartButtons from "@components/add-to-cart-buttons";
import ProductDetailImageAndTitleMobile from "@components/product-detail-image-and-title-mobile";
import ProductDetailTitleDesktop from "@components/product-detail-title-desktop";
import ProductDetailContainer from "@components/product-detail-container";
import VariantPriceDisplay from "@components/variant-price-display";

export default function DigitalProductDetail({
  product,
}: {
  product: Product;
}) {
  const [selectedQuantity, setSelectedQuantity] = useState<number>(2);
  const { loadingAddToCart, setPayWhatYouCanPrice } = useAddToCart(product);

  useProductPageViewed(product);
  const { hasPricesForCartRegion } =
    useCurrencyBasedCartRegionSwitcher(product);

  if (product === undefined || hasPricesForCartRegion === undefined)
    return <></>;
  return (
    <ProductDetailContainer product={product}>
      <div className="lg:self-auto w-full lg:w-2/3">
        <ProductDetailImageAndTitleMobile product={product} />
        <ProductDetailTitleDesktop product={product} />

        <section aria-labelledby="information-heading" className="mt-4">
          <ProductDescription description={product.description} />
          <div className="mt-4">
            <section aria-labelledby="options-heading">
              {hasPricesForCartRegion ? (
                <form>
                  <div className={"w-full items-center"}>
                    <div
                      className={
                        "mt-4 flex flex-col items-center justify-center"
                      }
                    >
                      <div className={"font-bold p-2"}>
                        <VariantPriceDisplay variant={product.variants[0]} />
                      </div>
                      <div>
                        <ProductQuantitySelector
                          setSelectedQuantity={(quantity) =>
                            setSelectedQuantity(quantity)
                          }
                        />
                      </div>
                    </div>
                    <div className="mt-4 mb-8">
                      {!loadingAddToCart && (
                        <AddToCartButtons
                          product={product}
                          variant_id={product.variants[0].id}
                          quantity={selectedQuantity}
                          navigate_to_cart_after_adding={true}
                        />
                      )}
                    </div>
                  </div>
                </form>
              ) : (
                <NoPricesForCountryMessage />
              )}
            </section>
          </div>
        </section>
      </div>

      <div className="mt-2 lg:mt-0 lg:col-start-2 lg:row-span-2 hidden lg:block lg:w-1/2">
        <div className="aspect-h-1 rounded-lg overflow-hidden">
          <ProductThumbnail product={product} />
          <div>
            <MoreFromCreatorLink product={product} />
          </div>
        </div>
      </div>

      {/* Product form */}
    </ProductDetailContainer>
  );
}
