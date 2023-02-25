
import Head from "next/head";
import * as React from "react";
import StoreLayout from "../components/layout/store-layout";
import {NextPageWithLayout} from "./_app";
import {useRouter} from "next/router";
import {ReactElement, useEffect, useState} from "react";
import {ProductWrapper} from "../transformers/getProduct";
import {productsTransformer} from "../transformers/getProducts";
import {EventList} from "../components/event-list";

const Page: NextPageWithLayout<{productWrappers: ProductWrapper[]}> = (props) => {
    const router = useRouter()
    const {storeSlug} = router.query
    const [products, setProducts] = useState<ProductWrapper[]>([])

    useEffect(() => {
        setProducts(props.productWrappers)
    }, [])

    return <>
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
    const result = await res.json()
    const productWrappers: ProductWrapper[] = productsTransformer({products: result.items})
    return {
        props: { productWrappers },
    }
}