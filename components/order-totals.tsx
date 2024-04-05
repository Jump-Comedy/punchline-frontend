import { formatRegionAmount } from "../utils/price";
import { Order } from "@medusajs/medusa";

type OrderTotalsProps = {
  order: Partial<Order>;
};

export default function OrderTotals({ order }: OrderTotalsProps) {
  return (
    <dl className="space-y-6 border-t border-gray-200 text-sm pt-10">
      <div className="flex justify-between">
        <dt className="font-medium text-gray-900">Subtotal</dt>
        <dd className="text-gray-700">
          {formatRegionAmount(order.region, order.subtotal)}
        </dd>
      </div>
      {order.shipping_total !== 0 && (
        <div className="flex justify-between">
          <dt className="font-medium text-gray-900">Service Fee</dt>
          <dd className="text-gray-700">
            {formatRegionAmount(order.region, order.shipping_total)}
          </dd>
        </div>
      )}
      <div className="flex justify-between">
        <dt className="font-medium text-gray-900">Tax</dt>
        <dd className="text-gray-700">
          {formatRegionAmount(order.region, order.tax_total)}
        </dd>
      </div>
      {order.discounts &&
        order.discounts.length !== 0 &&
        order.discount_total !== 0 && (
          <div className="flex justify-between">
            <dt className="font-medium text-gray-900">
              Promo Codes: {order.discounts.map((d) => d.code).join(", ")}
            </dt>
            <dd className="text-gray-700">
              -{formatRegionAmount(order.region, order.discount_total)}
            </dd>
          </div>
        )}
      {order.gift_card_total &&
        order.gift_cards &&
        order.gift_cards.length !== 0 && (
          <div className="flex justify-between">
            <dt className="font-medium text-gray-900">
              Gift Cards : {order.gift_cards.map((d) => d.code).join(", ")}
            </dt>
            <dd className="text-gray-700">
              -{formatRegionAmount(order.region, order.gift_card_total)}
            </dd>
          </div>
        )}
      <div className="flex justify-between">
        <dt className="font-medium text-gray-900">Total</dt>
        <dd className="text-gray-900">
          {formatRegionAmount(order.region, order.total)}
        </dd>
      </div>
      {order.refunded_total !== 0 && (
        <div className="flex justify-between">
          <dt className="font-medium text-gray-900">Refunds</dt>
          <dd className="text-gray-700">
            -{formatRegionAmount(order.region, order.refunded_total)}
          </dd>
        </div>
      )}
    </dl>
  );
}
