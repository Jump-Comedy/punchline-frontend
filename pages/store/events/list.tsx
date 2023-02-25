import StoreLayout from "../../../components/layout/store-layout";
import React, {ReactElement, useEffect, useState} from "react";
import {ProductWrapper} from "../../../transformers/getProduct";
import {NextPageWithLayout} from "../../_app";
import Head from "next/head";
import {productsTransformer} from "../../../transformers/getProducts";
import {EventList} from "../../../components/event-list";

const Page: NextPageWithLayout<{productWrappers: ProductWrapper[]}> = (props) => {

    const [products, setProducts] = useState<ProductWrapper[]>([])

    useEffect(() => {
        setProducts(props.productWrappers)
    }, [])

    return <>
        <Head>
            <title>My Comedy Tickets: Made by Comedians for Comedy Lovers</title>
            <meta property="og:image" content="https://i.imgur.com/VuRvaoH.png"/>
            <meta name="description" content="Comedy tickets at low prices with profits going directly to the performers. "/>
        </Head>
        <EventList products={products}/>
    </>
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