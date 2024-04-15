import { formatRegionAmount } from "../utils/price";
import { Cart } from "@medusajs/medusa";
import { removeGiftCardCode } from "../store/cart-slice";

type CartTotalsProps = {
  cart: Partial<Cart>;
  onRemoveDiscount?: (code: string) => void;
  onRemoveGiftCard?: (code: string) => void;
};

const serviceFeeTooltip =
  "This helps cover administrative fees so that the organizers get 100% of the price of the ticket.";

export default function CartTotals({
  onRemoveDiscount,
  onRemoveGiftCard,
  cart,
}: CartTotalsProps) {
  return (
    <dl className="border-t border-gray-200 py-6 px-4 space-y-6 sm:px-6">
      <div className="flex items-center justify-between">
        <dt className="text-sm">Subtotal</dt>
        <dd className="text-sm font-medium text-gray-900">
          {formatRegionAmount(cart.region, cart.subtotal)}
        </dd>
      </div>
      {cart.shipping_methods?.map((sm) => (
        <div key={sm.id}>
          {" "}
          {sm.subtotal !== 0 && (
            <div key={sm.id} className="flex items-center justify-between">
              <dt className="text-sm">
                {sm.shipping_option.name} <br />{" "}
                <span
                  className="tooltip tooltip-right"
                  data-tip={serviceFeeTooltip}
                >
                  <span className={"text-xs text-gray-400 items-baseline"}>
                    Learn more
                  </span>
                </span>
              </dt>
              <dd className="text-sm font-medium text-gray-900">
                {formatRegionAmount(cart.region, sm.subtotal)}
              </dd>
            </div>
          )}
        </div>
      ))}
      {cart.gift_cards &&
        cart.gift_cards.length !== 0 &&
        cart.gift_card_total !== 0 && (
          <div className="flex items-center justify-between">
            <dt className="text-sm">
              {!onRemoveGiftCard && (
                <>Gift Cards: {cart.gift_cards.map((d) => d.code).join(", ")}</>
              )}
              {onRemoveGiftCard && (
                <>
                  Gift Cards:{" "}
                  {cart.gift_cards.map((d) => (
                    <>
                      <div
                        onClick={() => onRemoveGiftCard(d.code)}
                        className="badge badge-info"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          className="inline-block w-4 h-4 stroke-current"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M6 18L18 6M6 6l12 12"
                          ></path>
                        </svg>
                        {d.code}
                      </div>
                    </>
                  ))}
                </>
              )}
            </dt>
            <dd className="text-sm font-medium text-gray-900">
              -{formatRegionAmount(cart.region, cart.gift_card_total)}
            </dd>
          </div>
        )}

      {cart.discounts &&
        cart.discounts.length !== 0 &&
        cart.discount_total !== 0 && (
          <div className="flex items-center justify-between">
            <dt className="text-sm">
              {!onRemoveDiscount && (
                <>Promo Codes: {cart.discounts.map((d) => d.code).join(", ")}</>
              )}
              {onRemoveDiscount && (
                <>
                  Promo Codes:{" "}
                  {cart.discounts.map((d) => (
                    <>
                      <div
                        onClick={() => onRemoveDiscount(d.code)}
                        className="badge badge-info"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          className="inline-block w-4 h-4 stroke-current"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M6 18L18 6M6 6l12 12"
                          ></path>
                        </svg>
                        {d.code}
                      </div>
                    </>
                  ))}
                </>
              )}
            </dt>
            <dd className="text-sm font-medium text-gray-900">
              -{formatRegionAmount(cart.region, cart.discount_total)}
            </dd>
          </div>
        )}
      <div className="flex items-center justify-between">
        <dt className="text-sm">Taxes</dt>
        <dd className="text-sm font-medium text-gray-900">
          {formatRegionAmount(cart.region, cart.tax_total)}
        </dd>
      </div>
      <div className="flex items-center justify-between border-t border-gray-200 pt-6">
        <dt className="text-base font-medium">Total</dt>
        <dd className="text-base font-medium text-gray-900">
          {formatRegionAmount(cart.region, cart.total)}
        </dd>
      </div>
    </dl>
  );
}
