import {useEffect, useState} from 'react'
import { CheckIcon } from '@heroicons/react/solid'
import { RadioGroup } from '@headlessui/react'
import { useRouter } from 'next/router'

import StoreLayout from "../../../../components/layout/store-layout";
import {useLazyGetProductQuery} from "../../../../store/apiSlice";
import {addLineItemToCart} from "../../../../store/cart-slice";
import {useAppDispatch} from "../../../../store/store";
import Image from "next/image";
import {ProductOption, ProductVariant} from "@medusajs/medusa";
import {toShowtime} from "../../../../utils/date";
import {formatMoneyAmount} from "../../../../utils/price";
import {toast, ToastContainer} from "react-toastify";



function classNames(...classes: any) {
    return classes.filter(Boolean).join(' ')
}

export default function ViewEvent() {
    const router = useRouter()
    const { productId } = router.query
    const [getProduct] = useLazyGetProductQuery()
    const [product, setProduct] = useState<any>(undefined);
    const [selectedVariantId, setSelectedVariantId] = useState<string>()
    const [selectedQuantity, setSelectedQuantity] = useState<number>(2)

    const dispatch = useAppDispatch();


    const addToCart = async (e: any) => {
        e.preventDefault();
            const lineItem = {
                variant_id: selectedVariantId,
                quantity: selectedQuantity
            };
            console.log("line item is ", lineItem)
            await dispatch(addLineItemToCart(lineItem));
        toast.success('Added to cart!', {position: "bottom-center"});
    }

    useEffect( () => {
        if (productId) {
            const load = async () => {
                const x = await getProduct(productId as string)
                setProduct(x.data)
                setSelectedVariantId(x.data?.variants[0].id as string)

            }
            load()
        }
    }, [productId, getProduct])
    if (product === undefined) return;
    return (
        <StoreLayout>
            {product && <div className="bg-white">
            <div className="max-w-2xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:gap-x-8">
                <ToastContainer/>
                <div className="lg:max-w-lg lg:self-end">
                    <div className="mt-4">
                        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">{product.title}</h1>
                    </div>

                    <section aria-labelledby="information-heading" className="mt-4">
                        <h2 id="information-heading" className="sr-only">
                            {product.description}
                        </h2>

                        <div className="flex items-center">
                            <p className="text-lg text-gray-900 sm:text-xl">{formatMoneyAmount(product.variants[0].prices[0])}</p>
                        </div>

                        <div className="mt-4 space-y-6">
                            <p className="text-base text-gray-500">{product.description}</p>
                        </div>

                        <div className="mt-6 flex items-center">
                            <CheckIcon className="flex-shrink-0 w-5 h-5 text-green-500" aria-hidden="true" />
                            <p className="ml-2 text-sm text-gray-500">In stock and ready to ship</p>
                        </div>
                    </section>
                </div>

                {/* Product image */}
                <div className="mt-10 lg:mt-0 lg:col-start-2 lg:row-span-2 lg:self-center">
                    <div className="aspect-w-1 aspect-h-1 rounded-lg overflow-hidden">
                        {product.thumbnail && <Image alt="Product Image" src={product.thumbnail} fill={true} className="w-full h-full object-center object-cover" />}
                    </div>
                </div>

                {/* Product form */}
                <div className="mt-10 lg:max-w-lg lg:col-start-1 lg:row-start-2 lg:self-start">
                    <section aria-labelledby="options-heading">
                        <h2 id="options-heading" className="sr-only">
                            Product options
                        </h2>

                        <form onSubmit={addToCart}>
                            <div className="sm:flex sm:justify-between">
                                {/* Size selector */}
                                {product.options.map( (o: ProductOption) => (
                                <RadioGroup defaultValue={product.variants[0].id}>
                                    <RadioGroup.Label className="block text-sm font-medium text-gray-700">{o.title}</RadioGroup.Label>
                                    <div className="mt-1 grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        {product.variants.map((v: ProductVariant) => (
                                            v.options.map(o => (
                                            <RadioGroup.Option
                                                as="div"
                                                onClick={() => setSelectedVariantId(v.id)}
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
                                                        <RadioGroup.Label as="p" className="text-base font-medium text-gray-900">
                                                            {toShowtime(o.value)}
                                                        </RadioGroup.Label>
                                                        <RadioGroup.Description as="p" className="mt-1 text-sm text-gray-500">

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
                                <select
                                    id="quantity"
                                    name="location"
                                    onChange={(e) => setSelectedQuantity(parseInt(e.target.value))}
                                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                                    value={selectedQuantity}
                                >
                                    <option>1</option>
                                    <option>2</option>
                                    <option>3</option>
                                    <option>4</option>
                                    <option>5</option>
                                    <option>6</option>

                                </select>
                            </div>
                            <div className="mt-10">
                                <button
                                    type="submit"
                                    className="w-full bg-indigo-600 border border-transparent rounded-md py-3 px-8 flex items-center justify-center text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-50 focus:ring-indigo-500"
                                >
                                    Add to bag
                                </button>
                            </div>
                        </form>
                    </section>
                </div>
            </div>
        </div>}
        </StoreLayout>
    )
}
