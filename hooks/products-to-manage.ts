import {EventListFilterTypes, Product} from "../models/models";
import {useAccount} from "./account";
import {useEffect, useState} from "react";
import {defaultPaginationInput} from "./pagination";
import {useLazyGetProductsToManageQuery} from "../store/apiSlice";
import {useSelector} from "react-redux";
import {selectAccount} from "../store/account-slice";

export default function useProductsToManage(filterType: EventListFilterTypes) {
    const [getProducts] = useLazyGetProductsToManageQuery()
    const account = useSelector(selectAccount)
    const [products, setProducts] = useState<Product[]>()

    useEffect(() => {
        if (!account) return
        getProducts({...defaultPaginationInput, filterType, accountId: account.id}).then(result => {
            setProducts(result.data?.items)
        })

    }, [account]);

    return products
}
