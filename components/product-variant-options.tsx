import {MoneyAmount, ProductOption} from "@medusajs/medusa";
import {RadioGroup} from "@headlessui/react";
import {classNames, Product, ProductVariant} from "../models/models";
import {VariantInfo} from "./variant-info";
import {formatMoneyAmount} from "../utils/price";
import StockIndicator from "./stock-indicator";
import React from "react";

type ProductVariantOptionsProps = {
    product: Product
    setVariantId: (variantId: string) => void
}

function displayPrice(v: ProductVariant) {
    console.log("prices ", v.prices)
    const calculatedPrice = (v as any).calculated_price
    const regularPrice = (v as any).original_price
    const currency = v.prices[0].currency_code
    console.log("calculated price ", calculatedPrice)
    console.log("regularPrice price ", regularPrice)
    if (calculatedPrice === regularPrice) {
        console.log("if...")
        return <div className={"text-3xl"}>{formatMoneyAmount(v.prices[0])}</div>
    } else if (calculatedPrice < regularPrice) {
        console.log("else if...")
        // find which price list calculatedPrice belongs to and get its name
        const priceWithPriceList = v.prices.find(p => p.price_list && p.amount === calculatedPrice && p.currency_code === currency)
        const priceWithoutPriceList = v.prices.find(p => !p.price_list && p.amount === regularPrice && p.currency_code === currency)
        console.log("price with price list ", priceWithPriceList)
        console.log("price without price list ", priceWithoutPriceList)
        if (priceWithPriceList && priceWithoutPriceList) {
            console.log("2 if...")
            return <div>
                <div className={"w-fit text-sm  bg-jump text-white rounded p-1"}>{priceWithPriceList.price_list?.name}</div>
                <div className={"text-3xl"}>{formatMoneyAmount(priceWithPriceList)}
                <div className={"line-through text-sm"}>{formatMoneyAmount(priceWithoutPriceList)}</div></div></div>
        } else if (priceWithoutPriceList) {
            console.log("2 else...")
            return <div className={"text-3xl"}>{formatMoneyAmount(priceWithoutPriceList)}</div>
        }
    }
    console.log("returning end")
    return <div className={"text-3xl"}>{formatMoneyAmount(v.prices[0])}</div>
}
export default function ProductVariantOptions({product, setVariantId}: ProductVariantOptionsProps) {
    return <>{product.options.map( (o: ProductOption) => (
        <RadioGroup defaultValue={product.activeVariants.length !== 0 ? product.activeVariants[0].id : ''} key={o.id}>
            <RadioGroup.Label className="block text-sm font-medium text-gray-700">{product.isPass ? 'Price' : o.title}</RadioGroup.Label>
            <div className="mt-1 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {(product.activeVariants.length !== 0 ? product.activeVariants : product.inactiveVariants).map((v: ProductVariant) => (
                        <RadioGroup.Option
                            as="div"
                            onClick={() => setVariantId(v.id)}
                            key={v.id}
                            value={v.id}
                            className={({ active }) =>
                                classNames(
                                    active ? 'ring-2 ring-indigo-500' : '',
                                    'relative block border border-gray-300 rounded-lg p-4 cursor-pointer focus:outline-none'
                                )
                            }
                        >
                            {({ active, checked }) => (
                                <>
                                <RadioGroup.Label as="span" className="text-base font-medium text-gray-900">
                                    {!product.is_giftcard && <VariantInfo variant={v}/>}
                                    {displayPrice(v)}
                                    </RadioGroup.Label>
                                    {!product.is_giftcard && <RadioGroup.Description as="span" className="mt-1 text-sm text-gray-500">
                                        <StockIndicator inventory_quantity={v.inventory_quantity} lowInventoryWarningThreshold={v.lowInventoryWarningThreshold}/>
                                    </RadioGroup.Description>}
                                    <div
                                        className={classNames(
                                            active ? 'border' : 'border-2',
                                            checked ? 'border-indigo-500' : 'border-transparent',
                                            'absolute -inset-px rounded-lg pointer-events-none'
                                        )}
                                        aria-hidden="true"
                                    />
                                </>
                            )}
                        </RadioGroup.Option>
                    ))}
            </div>
        </RadioGroup>
    ))}</>
}
