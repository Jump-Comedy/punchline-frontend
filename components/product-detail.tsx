"use client"
import {CityName} from "./city-name";
import {Cart} from "@medusajs/medusa";
import {Product, ProductVariant} from "../models/models";
import {Venue} from "./venue";
import {Participants} from "./participants";
import {toast, ToastContainer} from "react-toastify";
import AnalyticsCodeSnippet from "./analytics-code";
import React, {useCallback, useEffect, useState} from "react";
import {addLineItemToCart} from "../store/cart-slice";
import {toastOptions} from "../utils/toast-options";
import {createAddToCartPayload, sendGaEvent} from "../utils/google-analytics";
import {useAppDispatch} from "../store/store";
import {useRouter} from 'next/navigation'
import ProductVariantOptions from "./product-variant-options";
import ProductQuantitySelector from "./product-quantity-selector";
import ProductThumbnail from "./product-thumbnail";
import {firstVariantCanBeAddedToCart} from "../utils/event-display-helpers";
import {isApiError} from "../guards/isApiError";
import {toastWarning} from "../utils/display-errors";
import ProductContentBlocks from "./product-content-blocks";


export default function ProductDetail({product}: {product: Product}) {
    const router = useRouter()
    const [showAddToBag, setShowAddToBag] = useState<boolean | undefined>()
    const [selectedVariant, setSelectedVariant] = useState<ProductVariant>()
    const [loadingAddToCart, setLoadingAddToCart] = useState(false)
    const [loadingAddToCartAndCheckout, setLoadingAddToCartAndCheckout] = useState(false)
    const dispatch = useAppDispatch();
    const [selectedQuantity, setSelectedQuantity] = useState<number>(2)


    const addToCart = async (action: string) => {
        if (action === "checkout") {
            setLoadingAddToCartAndCheckout(true)
        } else {
            setLoadingAddToCart(true)
        }
        const lineItem = {
            variant_id: selectedVariant?.id,
            quantity: selectedQuantity
        };
        const result = await dispatch(addLineItemToCart(lineItem));
        if (isApiError(result.payload)) {
            toastWarning(result.payload)
        } else {
            sendGaEvent('add_to_cart', createAddToCartPayload(result.payload as Cart, selectedVariant?.id))
            if (action === 'checkout') {
                toast.success('Tickets added to cart!', toastOptions)
                router.push("/store/cart")
            } else {
                toast.success('Tickets added to cart!', toastOptions)
            }
        }
        setLoadingAddToCart(false)
        setLoadingAddToCartAndCheckout(false)
    }

    const setVariantId = useCallback((variantId: string) => {
        setSelectedVariant(product.activeVariants.find(v => v.id === variantId))
        const hasInventory = product.activeVariants.find(v => v.id === variantId && v.inventory_quantity != 0)
        setShowAddToBag(hasInventory !== undefined)
    }, [])

    useEffect( () => {
        if (product.activeVariants.length !== 0) {
            setVariantId(product.activeVariants[0].id as string)
        }
        setShowAddToBag(firstVariantCanBeAddedToCart(product.activeVariants))
    }, [product, setVariantId])

    if (product === undefined) return <></>;
    return <>{product && product.activeVariants && product.activeVariants.length !== 0 && <div className="bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:gap-x-8">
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

            {/* Product image */}
            <div className="mt-10 lg:mt-0 lg:col-start-2 lg:row-span-2">
                <div className="aspect-h-1 rounded-lg overflow-hidden">
                    <CityName name={product.venueArrangement.venue.city.name}/>
                    <ProductThumbnail product={product}/>
                    <div className={"hidden md:block"}><Venue venue={product.venueArrangement.venue}/></div>
                </div>
            </div>

            {/* Product form */}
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
                        <div className="mt-10">
                            {showAddToBag && <button onClick={() => addToCart('checkout')} disabled={loadingAddToCartAndCheckout} className="mb-3 btn btn-primary btn-block" type={"button"}>{loadingAddToCartAndCheckout ? <>Adding to cart</> : <>Add to Cart & Checkout</>}</button>}
                            {showAddToBag && <button onClick={() => addToCart('shop')} disabled={loadingAddToCart} className="btn btn-primary btn-block" type={"button"}>{loadingAddToCart ? <>Adding to cart</> : <>Add to Cart & Continue Shopping</>}</button>}

                            {!showAddToBag && <button disabled={true} className="mb-5  btn ghost btn-block">Add to Cart</button>}

                        </div>
                    </form>
                    <div className="mt-8">
                        <div className={"md:hidden"}><Venue venue={product.venueArrangement.venue}/></div>
                        <div className={"mt-8"}><ProductContentBlocks cards={product.productContentBlocks.map(pcb => pcb.contentBlock)}/></div>
                    </div>
                    <div className="mt-10">
                        <Participants variantParticipants={selectedVariant?.variantParticipants}/>
                    </div>
                </section>
            </div>
        </div>
    </div>}
    <ToastContainer/>
    <AnalyticsCodeSnippet entity={product.account}/>
        </>
}