import {formatRegionAmount} from "../utils/price";
import {Cart} from "@medusajs/medusa";
import Link from "next/link";

type CartTotalsProps = {
    cart: Partial<Cart>
}

export default function CartTotals({cart}: CartTotalsProps) {
    return <dl className="border-t border-gray-200 py-6 px-4 space-y-6 sm:px-6">
        <div className="flex items-center justify-between">
            <dt className="text-sm">Subtotal</dt>
            <dd className="text-sm font-medium text-gray-900">{formatRegionAmount(cart.region, cart.subtotal)}</dd>
        </div>
        {cart.shipping_methods?.map(sm => (
            <div key={sm.id}> {sm.subtotal !== 0 && <div key={sm.id} className="flex items-center justify-between">
                <dt className="text-sm">{sm.shipping_option.name}</dt>
                <dd className="text-sm font-medium text-gray-900">{formatRegionAmount(cart.region, sm.subtotal)}</dd>
            </div>}</div>
        ))}
        {cart.discounts && cart.discounts.length !== 0 && cart.discount_total !== 0 && <div className="flex items-center justify-between">
                <dt className="text-sm">
                    Promo Codes: {cart.discounts.map(d => d.code).join(", ")}
                </dt>
                <dd className="text-sm font-medium text-gray-900">-{formatRegionAmount(cart.region, cart.discount_total)}</dd>
        </div>}
        <div className="flex items-center justify-between">
            <dt className="text-sm">Taxes</dt>
            <dd className="text-sm font-medium text-gray-900">{formatRegionAmount(cart.region, cart.tax_total)}</dd>
        </div>
        <div className="flex items-center justify-between border-t border-gray-200 pt-6">
            <dt className="text-base font-medium">Total</dt>
            <dd className="text-base font-medium text-gray-900">{formatRegionAmount(cart.region, cart.total)}</dd>
        </div>
    </dl>
}