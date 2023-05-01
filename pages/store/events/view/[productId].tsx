import React, {ReactElement, useCallback, useEffect, useRef, useState} from 'react'
import {RadioGroup} from '@headlessui/react'
import {useRouter} from 'next/router'

import StoreLayout from "../../../../components/layout/store-layout";
import {addLineItemToCart} from "../../../../store/cart-slice";
import {useAppDispatch} from "../../../../store/store";
import {Cart, ProductOption} from "@medusajs/medusa";
import {formatMoneyAmount} from "../../../../utils/price";
import {toast, ToastContainer} from "react-toastify";
import StockIndicator from "../../../../components/stock-indicator";
import {NextPageWithLayout} from "../../../_app";
import {VariantInfo} from "../../../../components/variant-info";
import Head from "next/head";
import {productTransformer} from "../../../../transformers/getProduct";
import {toastOptions} from "../../../../utils/toast-options";
import {Venue} from "../../../../components/venue";
import {Product, ProductVariant} from "../../../../models/models";
import {Participants} from "../../../../components/participants";
import {CityName} from "../../../../components/city-name";
import {useLazyGetProductDetailQuery} from "../../../../store/apiSlice";
import {createAddToCartPayload, sendGaEvent} from "../../../../utils/google-analytics";
import {useSearchParams} from "next/navigation";

function classNames(...classes: any) {
    return classes.filter(Boolean).join(' ')
}

function firstVariantCanBeAddedToCart(variants: ProductVariant[]) {
    if (variants.length === 0) {
        return false
    } else {
        const first = variants[0];
        return first.manage_inventory && first.inventory_quantity !== 0
    }
}
type ProductPageProps = {
    product: Product
}
const Page: NextPageWithLayout<ProductPageProps> = ( {product: pagePropProduct}: ProductPageProps) => {
    const router = useRouter()
    const searchParams = useSearchParams()
    const preview = searchParams.get("preview")
    const productId = searchParams.get("productId")
    const [selectedVariantId, setSelectedVariantId] = useState<string>()
    const [selectedVariant, setSelectedVariant] = useState<ProductVariant>()
    const [selectedQuantity, setSelectedQuantity] = useState<number>(2)
    const [showAddToBag, setShowAddToBag] = useState<boolean | undefined>()
    const [showManualQuantity, setShowManualQuantity] = useState(false)
    const quantityRef = useRef<HTMLInputElement>(null)
    const [product, setProduct] = useState<Product>(pagePropProduct)
    const [getProductDetail] = useLazyGetProductDetailQuery()
    const [loadingAddToCart, setLoadingAddToCart] = useState(false)
    const [loadingAddToCartAndCheckout, setLoadingAddToCartAndCheckout] = useState(false)

    const dispatch = useAppDispatch();

    const updateQuantity = (quantity: string) => {
        if (quantity.trim() === '') return
        if (quantity === '10+') {
            setShowManualQuantity(true)
            return;
        }
        const numQuantity = parseInt(quantity)
        if (isNaN(numQuantity)) return;
        setSelectedQuantity(numQuantity)
    }

    useEffect(() => {
        if (quantityRef.current)
            quantityRef.current.focus()
    }, [quantityRef, showManualQuantity])

    useEffect(() => {
        if (!preview) return;
        const load = async () => {
            setProduct((await getProductDetail(productId as string)).data as Product)
        }
        load()

    }, [productId, preview])

    const setVariantId = useCallback((variantId: string) => {
        setSelectedVariantId(variantId)
        setSelectedVariant(product.activeVariants.find(v => v.id === variantId))
        const hasInventory = product.activeVariants.find(v => v.id === variantId && v.inventory_quantity != 0)
        setShowAddToBag(hasInventory !== undefined)
    }, [])
    const addToCart = async (action: string) => {
        if (action === "checkout") {
            setLoadingAddToCartAndCheckout(true)
        } else {
            setLoadingAddToCart(true)
        }
        const lineItem = {
            variant_id: selectedVariantId,
            quantity: selectedQuantity
        };
        const result = await dispatch(addLineItemToCart(lineItem));
        if (!result.payload) {
            toast.warning('Could not add to cart.', toastOptions);
        } else {
            sendGaEvent('add_to_cart', createAddToCartPayload(result.payload as Cart, selectedVariantId))
            if (action === 'checkout') {
                router.push("/store/cart").then(() => toast.success('Tickets added to cart!', toastOptions))
            } else {
                toast.success('Tickets added to cart!', toastOptions)
            }
        }
        setLoadingAddToCart(false)
        setLoadingAddToCartAndCheckout(false)
    }

    useEffect( () => {
        if (product.activeVariants.length !== 0) {
            setVariantId(product.activeVariants[0].id as string)
        }
        setShowAddToBag(firstVariantCanBeAddedToCart(product.activeVariants))
    }, [product, setVariantId])
    if (product === undefined) return <></>;
    return (
        <>
            <Head>
                <title>{product.title}: {product.description}</title>
                <meta property="og:image" content={product.thumbnail as string}/>
                <meta name="description" content={product.description as string}/>
            </Head>
            {product && product.activeVariants && product.activeVariants.length !== 0 && <div className="bg-white">
            <div className="max-w-2xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:gap-x-8">
                <div className="lg:max-w-lg lg:self-end">
                    <div className="mt-4">
                        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">{product.title}</h1>
                    </div>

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
                        {product.thumbnail && <img alt="Product Image" src={product.thumbnail} className="w-full h-full object-center object-cover" />}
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
                                {/* Size selector */}
                                {product.options.map( (o: ProductOption) => (
                                <RadioGroup defaultValue={product.activeVariants[0].id} key={o.id}>
                                    <RadioGroup.Label className="block text-sm font-medium text-gray-700">{o.title}</RadioGroup.Label>
                                    <div className="mt-1 grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        {product.activeVariants.map((v: ProductVariant) => (
                                            v.options.map(o => (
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
                                                            <VariantInfo variant={v}/>
                                                            <div className={"text-3xl"}>{formatMoneyAmount(v.prices[0])}</div>
                                                        </RadioGroup.Label>
                                                        <RadioGroup.Description as="span" className="mt-1 text-sm text-gray-500">
                                                            <StockIndicator inventory_quantity={v.inventory_quantity}/>
                                                        </RadioGroup.Description>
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
                                            </RadioGroup.Option>)
                                            )))}
                                    </div>
                                </RadioGroup>
                                    ))}
                            </div>
                            <div className={"mt-4"}>
                                <label htmlFor="quantity" className="block text-sm font-medium text-gray-700">
                                    Quantity
                                </label>
                                {!showManualQuantity ? <select
                                    id="quantity"
                                    name="location"
                                    onChange={(e) => updateQuantity(e.target.value)}
                                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                                    value={selectedQuantity}
                                >
                                    <option>1</option>
                                    <option>2</option>
                                    <option>3</option>
                                    <option>4</option>
                                    <option>5</option>
                                    <option>6</option>
                                    <option>7</option>
                                    <option>8</option>
                                    <option>9</option>
                                    <option>10</option>
                                    <option>10+</option>
                                </select> :
                                <input ref={quantityRef} autoComplete={"off"} name={"quantity"} type={"text"} onChange={e => updateQuantity(e.target.value)}
                                       className="mt-1 block w-24 pl-3 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md" />}
                            </div>
                            <div className="mt-10">
                                {showAddToBag && <button onClick={() => addToCart('checkout')} disabled={loadingAddToCartAndCheckout} className="mb-3 btn btn-primary btn-block" type={"button"}>{loadingAddToCartAndCheckout ? <>Adding to cart</> : <>Add to Cart & Checkout</>}</button>}
                                {showAddToBag && <button onClick={() => addToCart('shop')} disabled={loadingAddToCart} className="btn btn-primary btn-block" type={"button"}>{loadingAddToCart ? <>Adding to cart</> : <>Add to Cart & Continue Shopping</>}</button>}

                                {!showAddToBag && <button disabled={true} className="mb-5  btn ghost btn-block">Add to Cart</button>}

                            </div>
                        </form>
                        <div className="mt-8">
                            <Venue venue={product.venueArrangement.venue}/>
                        </div>
                        <div className="mt-10">
                            <Participants variantParticipants={selectedVariant?.variantParticipants}/>
                        </div>
                    </section>
                </div>
            </div>
        </div>}
            <ToastContainer/>
        </>
    )
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return <StoreLayout>{page}</StoreLayout>
}

export async function getStaticPaths() {
    const res = await fetch(`${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}/seo/latest-event-ids`, {
        credentials: 'include',
        headers: {Authentication: `Bearer ${process.env.NEXT_PUBLIC_PUBLIC_JWT_TOKEN}` }
    })
    const ids = await res.json()
    const shape = ids.map( (s: string) => { return {params: {productId: s} }})
    return {
        paths: shape,
        fallback: "blocking"
    }
}


export async function getStaticProps(context: any) {
    const url = `${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}/seo/events/${context.params.productId}`;
    const res = await fetch(url, {
        credentials: 'include',
        headers: {Authentication: `Bearer ${process.env.NEXT_PUBLIC_PUBLIC_JWT_TOKEN}`}
    })
    const wrapper = productTransformer(await res.json())
    return {
        props: { product: wrapper },
    }
}