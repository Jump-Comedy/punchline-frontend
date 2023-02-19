import StoreLayout from "../../../components/layout/store-layout";
import {MoneyAmount, ProductVariant} from "@medusajs/medusa";
import {toShowtime} from "../../../utils/date";
import {formatMoneyAmount} from "../../../utils/price";
import StockIndicator from "../../../components/stock-indicator";
import {isProductInStock} from "../../../utils/cart";
import React, {ReactElement, useEffect, useState} from "react";
import {ProductWrapper} from "../../../transformers/getProduct";
import {NextPageWithLayout} from "../../_app";
import Head from "next/head";
import {productsTransformer} from "../../../transformers/getProducts";

const Page: NextPageWithLayout<{productWrappers: ProductWrapper[]}> = (props) => {

    const [products, setProducts] = useState<ProductWrapper[]>()

    useEffect(() => {
        setProducts(props.productWrappers)
    }, [])

    const firstVariant = (variants: ProductVariant[]): ProductVariant | undefined => {
        return variants && variants.length !== 0 ? variants[0] : undefined
    }
    return <>
        <Head>
            <title>My Comedy Tickets: Made by Comedians for Comedy Lovers</title>
            <meta property="og:image" content="https://i.imgur.com/VuRvaoH.png"/>
            <meta name="description" content="Comedy tickets at low prices with profits going directly to the performers. "/>
        </Head>
        <div className="grid grid-cols-1 gap-y-4 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3 lg:gap-x-8">
                    {products && products.map(({original: product, variants}) => (
                        <React.Fragment key={product.id}>{variants.length !== 0 && <div
                            className="group relative bg-white border border-gray-200 rounded-lg flex flex-col overflow-hidden"
                        >
                            <div className="aspect-w-3 aspect-h-4 bg-gray-200 group-hover:opacity-75 sm:aspect-none">
                                {product.thumbnail && <img
                                    src={product.thumbnail}
                                    alt={product.title}
                                    className="w-full h-full object-center object-cover sm:w-full sm:h-full"
                                />}
                            </div>
                            <div className="flex-1 p-4 space-y-2 flex flex-col">
                                <h3 className="text-sm font-medium text-gray-900">
                                    <a href={`/store/events/view/${product.id}`}>
                                        <span aria-hidden="true" className="absolute inset-0" />
                                        {product.title}
                                    </a>
                                </h3>
                                <p className="text-sm text-gray-500">{product.description}</p>
                                <div className="flex-1 flex flex-col justify-end">
                                    {variants.map(v => (
                                        <p key={v.id} className="text-sm italic text-gray-500">{v.options.map(o => `${toShowtime(o.value)}`)}</p>
                                    ))}
                                    <p className="text-base font-medium text-gray-900">{formatMoneyAmount(firstVariant(variants)?.prices[0] as MoneyAmount)}</p>
                                </div>
                                <StockIndicator inStock={isProductInStock(product)}/>
                            </div>
                        </div>}</React.Fragment>
                    ))}
                </div></>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return <StoreLayout><div className="bg-white">
        <div className="max-w-2xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:max-w-7xl lg:px-8">{page}</div></div></StoreLayout>
}

export async function getStaticProps() {
    const res = await fetch(`${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}/store/products`, {
        credentials: 'include',
        headers: {Authentication: `Bearer ${process.env.NEXT_PUBLIC_PUBLIC_JWT_TOKEN}`}
    })
    const productWrappers: ProductWrapper[] = productsTransformer(await res.json())
    return {
        props: { productWrappers },
    }
}