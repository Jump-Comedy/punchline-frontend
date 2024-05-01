import { ProductVariant } from "@medusajs/medusa";
import { formatAmount, formatMoneyAmount } from "@utils/price";
import React, { useEffect, useState } from "react";
import { useCart } from "@hooks/cart";
import { useLazyGetPriceBasedVariantPriceRangeQuery } from "@store/adsSlice";

function displayPrice(v: ProductVariant) {
  const calculatedPrice = (v as any).calculated_price;
  const regularPrice = (v as any).original_price;
  const currency = v.prices[0].currency_code;
  if (calculatedPrice === regularPrice) {
    return <div className={"text-2xl"}>{formatMoneyAmount(v.prices[0])}</div>;
  } else if (
    (calculatedPrice !== null && regularPrice == null) ||
    calculatedPrice < regularPrice
  ) {
    // find which price list calculatedPrice belongs to and get its name
    const priceWithPriceList = v.prices.find(
      (p) => p.price_list && p.currency_code === currency,
    );
    const priceWithoutPriceList = v.prices.find(
      (p) => !p.price_list && p.currency_code === currency,
    );
    if (priceWithPriceList && priceWithoutPriceList) {
      return (
        <div>
          <div className={"w-fit text-sm  bg-jump text-white rounded p-1"}>
            {priceWithPriceList.price_list?.name}
          </div>
          <div className={"text-2xl"}>
            {formatMoneyAmount(priceWithPriceList)}
            <div className={"line-through text-sm"}>
              {formatMoneyAmount(priceWithoutPriceList)}
            </div>
          </div>
        </div>
      );
    } else if (priceWithoutPriceList) {
      return (
        <div className={"text-2xl"}>
          {formatMoneyAmount(priceWithoutPriceList)}
        </div>
      );
    }
  }
  return <div className={"text-2xl"}>{formatMoneyAmount(v.prices[0])}</div>;
}

function displayPriceRange(
  variant: ProductVariant,
  range: { from_amount: number; to_amount: number },
  currency_code: string,
) {
  let display;
  if (!range.from_amount && !range.to_amount) {
    return displayPrice(variant);
  } else if (
    range.from_amount &&
    range.to_amount &&
    range.from_amount !== range.to_amount
  ) {
    display = `${formatAmount(currency_code, range.from_amount)}-${formatAmount("", range.to_amount)}`;
  } else if (range.from_amount === range.to_amount) {
    display = `${formatAmount(currency_code, range.from_amount)}`;
  }

  return <div className={"text-2xl"}>{display}</div>;
}

export default function VariantPriceDisplay({
  variant,
}: {
  variant: ProductVariant;
}) {
  const cart = useCart();
  const [getPriceBasedVariantPriceRange] =
    useLazyGetPriceBasedVariantPriceRangeQuery();
  const [priceRange, setPriceRange] = useState<{
    from_amount: number;
    to_amount: number;
  }>();
  useEffect(() => {
    if (!variant.seatingChart || !cart || !cart.region) return;
    getPriceBasedVariantPriceRange({
      variant_id: variant.id,
      currency_code: cart.region.currency_code,
    }).then((r) => {
      setPriceRange(r.data as any);
    });
  }, [cart?.region]);
  if (!cart || !cart.region) return <></>;
  return (
    <div>
      {!variant.seatingChart && displayPrice(variant)}
      {variant.seatingChart &&
        priceRange !== undefined &&
        displayPriceRange(variant, priceRange, cart.region.currency_code)}
    </div>
  );
}
