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
  onPayWhatYouCanPriceChange,
}: {
  variant: ProductVariant;
  onPayWhatYouCanPriceChange?: (price: number) => void;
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
    <>
      {!variant.is_pay_what_you_like && (
        <div>
          {!variant.seatingChart && displayPrice(variant)}
          {variant.seatingChart &&
            priceRange !== undefined &&
            displayPriceRange(variant, priceRange, cart.region.currency_code)}
        </div>
      )}
      {onPayWhatYouCanPriceChange && variant.is_pay_what_you_like && (
        <div
          className={
            "flex flex-col bg-gray-100 p-2 rounded-xl gap-2 my-2 items-center"
          }
        >
          {variant.pay_what_you_like_label && (
            <div className={"font-semibold text-lg"}>
              {variant.pay_what_you_like_label}
            </div>
          )}
          <div className={"flex gap-x-2 text-lg items-center"}>
            <div>{cart.region.currency_code.toUpperCase()}</div>
            <div>
              <input
                onChange={(e: any) => {
                  const amount = e.target.value * 100;
                  if (amount >= variant.prices[0].amount) {
                    onPayWhatYouCanPriceChange(e.target.value * 100);
                  }
                }}
                min={variant.prices[0].amount / 100}
                type={"number"}
                className={"input input-bordered w-28 h-10"}
                defaultValue={variant.prices[0].amount / 100}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
