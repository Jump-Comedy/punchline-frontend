"use client"
import {useEffect, useState} from "react";
import {useLazyGetProductDetailQuery} from "../../../../../../store/apiSlice";
import {Product} from "../../../../../../models/models";
import ProductDetail from "../../../../../../components/product-detail";

export default function Page({params}: any) {

    const [getProductDetail] = useLazyGetProductDetailQuery()
    const [product, setProduct] = useState<Product>()
        useEffect(() => {
        if (!params.productId) return;
        const load = async () => {
            setProduct((await getProductDetail(params.productId as string)).data as Product)
        }
        load()

    }, [params.productId])
    if (!product) return <div>Loading...</div>
    return <ProductDetail product={product}/>
}