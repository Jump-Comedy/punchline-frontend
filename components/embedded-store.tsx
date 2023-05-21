"use client"
import {Product, ProductsByRegion, ProductVariant} from "../models/models";
import React, {useEffect, useState} from "react";
import ProductThumbnail from "./product-thumbnail";
import ProductVariantOptions from "./product-variant-options";
import ProductQuantitySelector from "./product-quantity-selector";
import {useRegionalProducts} from "../hooks/use-regional-products";
import Image from "next/image";
import {createAddToCartPayload, createSelectItemPayload, sendGaEvent} from "../utils/google-analytics";
import {formatMoneyAmount} from "../utils/price";
import {Cart, MoneyAmount} from "@medusajs/medusa";
import StockIndicator from "./stock-indicator";
import {getItemCount, isProductInStock} from "../utils/cart";
import {consolidatedShowtimes, firstVariant, firstVariantCanBeAddedToCart} from "../utils/event-display-helpers";
import {addLineItemToCart, selectCartState} from "../store/cart-slice";
import {toast, ToastContainer} from "react-toastify";
import {toastOptions} from "../utils/toast-options";
import {useAppDispatch} from "../store/store";
import {useSelector} from "react-redux";
import CartItems from "./cart-items";
import CustomerFieldsForCheckout from "./forms/customer-fields-for-checkout";
import CartTotals from "./cart-totals";
import Link from "next/link";
import {addError, clearMessages} from "../store/messages-slice";
import {scrollToTop} from "../utils/scroll-to-top";
import Messages from "./messages";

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
        setShowAddToBag(hasInventory !== undefined)
    }

    const customerFieldValidationHandler = (e: any) => {
        dispatch(addError(e.errors))
        scrollToTop()
    }

    const paymentSessionErrorHandler = (str: any) => {
        dispatch(addError(str))
        scrollToTop()
    }

    const preContinueToPaymentHook = () => {
        dispatch(clearMessages())
    }


    useEffect(() => {
        if ( (!products || products.length === 0) && !checkingOut) return
        const first = products.find(p => p.activeVariants.length !== 0)
        if (first) {
            setProduct(first)
        }
    }, [products, checkingOut])

    useEffect(() => {
        if (checkingOut) {
            setProduct(undefined)
        }
    }, [checkingOut])


    const updateQuantity = async (result: any) => {
        if (!result.payload) {
            toast.warning('Could not update quantity.', toastOptions);
            return
        }
        toast.success('Quantity updated', toastOptions);
    }
    const deleteLineItem = async () => {
        toast.success('Item removed from cart', {...toastOptions});
    }

    useEffect(() => {
        if (cart.items.length === 0) {
            setCheckingOut(false)
        }
    }, [cart])

    useEffect(() => {
        if (!product) return
        if (product.activeVariants.length !== 0) {
            setVariantId(product.activeVariants[0].id as string)
            setRest(products.filter(p=> p.activeVariants.length !== 0 && p.id !== product.id))
        }
        setShowAddToBag(firstVariantCanBeAddedToCart(product.activeVariants))
    }, [product])

    return <div className={"flex-col"}>
        <ToastContainer/>
        <div className={"bg-gray-200 p-4"}>
            {getItemCount(cart) === 0 && <div></div>}
            {getItemCount(cart) !== 0 && checkingOut && <Link href={"#"} onClick={(e: any) => {
                e.preventDefault()
                setCheckingOut(false)
            }}>Back to Store</Link>}
            {getItemCount(cart) !== 0 && !checkingOut && <Link href={"#"} onClick={(e: any) => {
                e.preventDefault()
                setCheckingOut(true)
            }}>Checkout ({getItemCount(cart)})</Link>}

        </div>
        <div className={"flex flex-col sm:flex-row items-start p-4"}>
            <div className={"w-full sm:w-2/3"}>
                <div className="bg-white">

                    {product && !checkingOut && <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:gap-x-8">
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
                    {checkingOut && <div className={"flex flex-col gap-4 sm:flex-row p-4"}>
                        <div className={"w-full sm:w-1/2"}>
                            <CartItems deleteLineItem={deleteLineItem} updateQuantity={updateQuantity}/>
                            <CartTotals cart={cart}/>
                        </div>
                        <div className={"w-full sm:w-1/2"}>
                            <div>
                                <Messages/>
                            </div>
                            <CustomerFieldsForCheckout
                                preContinueToPaymentHook={preContinueToPaymentHook}
                                customerFieldValidationHandler={customerFieldValidationHandler}
                                paymentSessionErrorHandler={paymentSessionErrorHandler} />
                        </div>
                    </div>}
                </div>
            </div>
            {!checkingOut && <div className={"w-full sm:w-1/3"}>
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
                                    <Link href={`#`} onClick={e => {
                                        e.preventDefault()
                                        sendGaEvent('select_item', createSelectItemPayload(product, "embedded-list", "embedded-list"))
                                        setProduct(product)
                                        scrollToTop()
                                    }}>
                                        <span aria-hidden="true" className="absolute inset-0" />
                                        {product.title}
                                    </Link>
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
                </div>
            </div>}
        </div>
    </div>
}