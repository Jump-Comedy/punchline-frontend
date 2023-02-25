
import Head from "next/head";
import * as React from "react";
import StoreLayout from "../components/layout/store-layout";
import {NextPageWithLayout} from "./_app";
import {ReactElement, useEffect, useState} from "react";
import {ProductWrapper} from "../transformers/getProduct";
import {productsTransformer} from "../transformers/getProducts";
import {EventList} from "../components/event-list";
import {Store} from "../models/models";

const Page: NextPageWithLayout<{store: Store, productWrappers: ProductWrapper[]}> = (props) => {
    const [products, setProducts] = useState<ProductWrapper[]>([])
    const [store, setStore] = useState<Store>()

    useEffect(() => {
        setProducts(props.productWrappers)
        setStore(props.store)
    }, [])

    return <>
        <Head>
            <title>{store && store.name}</title>
        </Head>
        <EventList products={products}/>
    </>




}
export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return <StoreLayout><div className="bg-white">
        <div className="max-w-2xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:max-w-7xl lg:px-8">{page}</div></div></StoreLayout>
}

export async function getStaticPaths() {
    const res = await fetch(`${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}/admin/c/stores`, {
        credentials: 'include',
        headers: {Authentication: `Bearer ${process.env.NEXT_PUBLIC_PUBLIC_JWT_TOKEN}` }
    })
    const stores = await res.json()
    const shape = stores.map( (s: any) => { return {params: {storeSlug: s.slug} }})
    return {
        paths: shape,
        fallback: false, // can also be true or 'blocking'
    }
}

export async function getStaticProps(context: any) {
    const res = await fetch(`${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}/admin/c/stores/${context.params.storeSlug}/products`, {
        credentials: 'include',
        headers: {Authentication: `Bearer ${process.env.NEXT_PUBLIC_PUBLIC_JWT_TOKEN}`}
    })
    const storeRes = await fetch(`${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}/admin/c/stores/slug/${context.params.storeSlug}`, {
        credentials: 'include',
        headers: {Authentication: `Bearer ${process.env.NEXT_PUBLIC_PUBLIC_JWT_TOKEN}`}
    })
    const result = await res.json()
    const store = await storeRes.json()
    const productWrappers: ProductWrapper[] = productsTransformer({products: result.items})
    return {
        props: { productWrappers, store },
    }
}