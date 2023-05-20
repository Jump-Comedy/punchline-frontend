"use client"
import {Product, ProductsByRegion, ProductVariant} from "../models/models";
import React, {useEffect, useState} from "react";
import ProductThumbnail from "./product-thumbnail";
import ProductVariantOptions from "./product-variant-options";
import ProductQuantitySelector from "./product-quantity-selector";
import {useRegionalProducts} from "../hooks/use-regional-products";
import Image from "next/image";
import {createAddToCartPayload, sendGaEvent} from "../utils/google-analytics";
import {formatMoneyAmount} from "../utils/price";
import {Cart, MoneyAmount} from "@medusajs/medusa";
import StockIndicator from "./stock-indicator";
import {getItemCount, isProductInStock} from "../utils/cart";
import {consolidatedShowtimes, firstVariant, firstVariantCanBeAddedToCart} from "../utils/event-display-helpers";
import {addLineItemToCart, selectCartState} from "../store/cart-slice";
import {toast} from "react-toastify";
import {toastOptions} from "../utils/toast-options";
import {useAppDispatch} from "../store/store";
import {ShoppingCartIcon} from "@heroicons/react/outline";
import {useSelector} from "react-redux";
import CartItems from "./cart-items";
import useCustomerInfoValues from "../hooks/customer-info-values";
import CustomerFieldsForCheckout from "./forms/customer-fields-for-checkout";
import CartTotals from "./cart-totals";

export default function EmbeddedStore({productsByRegion}: {productsByRegion: ProductsByRegion[]}) {

    const products = useRegionalProducts(productsByRegion) as Product[]
    const [selectedQuantity, setSelectedQuantity] = useState(2)
    const [selectedVariant, setSelectedVariant] = useState<ProductVariant>()
    const [product, setProduct] = useState<Product>()
    const [rest, setRest] = useState<Product[]>()
    const [showAddToBag, setShowAddToBag] = useState(true)
    const [loadingAddToCart, setLoadingAddToCart] = useState(false)
    const dispatch = useAppDispatch()
    const cart = useSelector(selectCartState) as Cart;
    const [checkingOut, setCheckingOut] = useState(false)
    const {customerInfoInitialValues, setCustomerInfoInitialValues, loggedIn} = useCustomerInfoValues()

    useEffect(() => {
        if (!checkingOut) return
        setProduct(undefined)
        setRest(products)
    }, [checkingOut])

    const addToCart = async () => {
        setLoadingAddToCart(true)
        const lineItem = {
            variant_id: selectedVariant?.id,
            quantity: selectedQuantity
        };
        const result = await dispatch(addLineItemToCart(lineItem));
        if (!result.payload) {
            toast.warning('Could not add to cart.', toastOptions);
        } else {
            sendGaEvent('add_to_cart', createAddToCartPayload(result.payload as Cart, selectedVariant?.id))
        }
        setLoadingAddToCart(false)
        setCheckingOut(true)
    }

    const setVariantId = (variantId: string) => {
        const v = product?.activeVariants.find(v => v.id === variantId)
        setSelectedVariant(v)
        const hasInventory = product?.activeVariants.find(v => v.id === variantId && v.inventory_quantity != 0)
        console.log("inv is ", hasInventory)
        setShowAddToBag(hasInventory !== undefined)
    }


    useEffect(() => {
        if (!products || products.length === 0) return
        const first = products.find(p => p.activeVariants.length !== 0)
        if (first) {
            setProduct(first)
            setRest(products.filter(p=> p.activeVariants.length !== 0 && p.id !== first.id))
        }
    }, [products])

    useEffect(() => {
        if (!product) return
        if (product.activeVariants.length !== 0) {
            setVariantId(product.activeVariants[0].id as string)
        }
        setShowAddToBag(firstVariantCanBeAddedToCart(product.activeVariants))
    }, [product])

    return <div className={"flex-col sm:flex"}>
        <div>
            <ShoppingCartIcon
                className="h-6 md:h-8 text-gray-400 group-hover:text-gray-500"
                aria-hidden="true"
            />
            <span className="ml-2 text-sm md:text-base font-medium text-gray-700 group-hover:text-gray-800">
            {getItemCount(cart)}</span>
        </div>
        <div>
            <CartItems/>
            <CartTotals cart={cart}/>
        </div>
        <div>
            <CustomerFieldsForCheckout loggedIn={loggedIn} initialValues={customerInfoInitialValues} onSubmit={() => console.log("pay")}/>
        </div>
        <div className={"w-full sm:w-2/3"}>
            <div className="bg-white">
                {product && <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:gap-x-8">
                    <div className="lg:max-w-lg lg:self-end">
                        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">{product.title}</h1>

                        <section aria-labelledby="information-heading" className="mt-4">
                            <h2 id="information-heading" className="sr-only">
                                {product.description}
                            </h2>
                            <div className="mt-4 space-y-6">
                                <p className="text-base text-gray-500" style={{whiteSpace: "pre-wrap"}}>{product.description}</p>
                            </div>
                        </section>
                    </div>
                    <div className="mt-10 lg:mt-0 lg:col-start-2 lg:row-span-2">
                        <div className="aspect-h-1 rounded-lg overflow-hidden">
                            <ProductThumbnail product={product}/>
                        </div>
                    </div>
                    <div className="mt-10 lg:max-w-lg lg:col-start-1 lg:row-start-2 lg:self-start">
                        <section aria-labelledby="options-heading">
                            <h2 id="options-heading" className="sr-only">
                                Product options
                            </h2>

                            <form>
                                <div className="sm:flex sm:justify-between">
                                    <ProductVariantOptions product={product} setVariantId={(variantId) => setVariantId(variantId)}/>
                                </div>
                                <div className={"mt-4"}>
                                    <ProductQuantitySelector setSelectedQuantity={(quantity) => setSelectedQuantity(quantity)}/>
                                </div>
                                <div className="mt-4">
                                    {showAddToBag ? <button onClick={() => addToCart()} disabled={loadingAddToCart} className="mb-3 btn btn-primary btn-block" type={"button"}>
                                            Add to Cart</button>
                                        :
                                        <button disabled={true} className="mb-5  btn ghost btn-block">Add to Cart</button>}
                                </div>

                            </form>
                        </section>
                    </div>
                </div>}
            </div>
        </div>
        <div className={"w-full sm:w-1/3"}>
            <div className="grid grid-cols-1">
                {rest && rest.length !== 0 && products.map((product) => (
                    <React.Fragment key={product.id}>{ (product.activeVariants.length !== 0) && <div
                        className="group relative bg-white border border-gray-200 rounded-lg flex overflow-hidden"
                    >
                        <div className="bg-gray-200 w-1/3">
                            <Image
                                priority={true}
                                src={product.thumbnail as string}
                                alt={product.title}
                                className="w-auto h-auto"
                                width={800}
                                height={800}
                            />
                        </div>
                        <div className="flex-1 p-4 space-y-2 flex flex-col">
                            <h3 className="text-sm font-medium text-gray-900">
                                    {product.title}
                            </h3>
                            <div className="flex-1 flex flex-col justify-end">
                                {consolidatedShowtimes(product).map(v => (
                                    <p key={v} className="text-xs md:text-sm italic text-gray-500">{v}</p>
                                ))}
                                <p className="text-base font-medium text-gray-900">{formatMoneyAmount(firstVariant((product.activeVariants))?.prices[0] as MoneyAmount)}</p>
                            </div>
                            <StockIndicator inStock={isProductInStock(product)}/>
                        </div>
                    </div>}</React.Fragment>
                ))}
                {products && products.length === 0 && <div>No events found.</div>}
            </div>
        </div>
    </div>
}