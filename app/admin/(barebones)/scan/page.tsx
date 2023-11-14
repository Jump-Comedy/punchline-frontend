"use client"
import {useLazyGetProductsToManageQuery} from "../../../../store/apiSlice";
import {useEffect, useState} from "react";
import {EventListFilterTypes, Product} from "../../../../models/models";
import Image from 'next/image'
import Link from "next/link";
import {toShowtime} from "../../../../utils/date";
import {useSelector} from "react-redux";
import {selectAccount} from "../../../../store/account-slice";

export default function Page() {
    const [getProducts] = useLazyGetProductsToManageQuery()
    const [products, setProducts] = useState<Product[]>()
    const account = useSelector(selectAccount)

    useEffect(() => {
        if (!account) return
        const load = async () => {
            const products = await getProducts({limit: 100, offset: 0, accountId: account.id, filterType: EventListFilterTypes.SHOW_ALL})
            setProducts(products.data?.items as Product[])
        }
        load()
    }, [getProducts, account])

    if (!products) return <div>Loading...</div>
    return <ul role="list" className="divide-y divide-gray-100 p-4">
        {products.map(product => <li key={product.id} className="flex justify-between gap-x-6 py-5">
            <div className="flex gap-x-4">
                <Image className="h-12 w-12 flex-none rounded-full bg-gray-50"
                      width={200}
                      height={200}
                     src={product.thumbnail as string}
                     alt=""/>
                    <div className="min-w-0 flex-auto">
                        <p className="text-sm font-semibold leading-6 text-gray-900">{product.title}</p>
                        <div className="mt-1 text-xs leading-5 text-gray-500"><div className={"flex gap-x-2"}>{product.variants.map(v => <div key={v.id}>{toShowtime(v.options[0].value)}</div>)}</div></div>
                    </div>
            </div>
            <div className="sm:flex sm:flex-col sm:items-end">
                <Link href={`/admin/events/${product.id}/scan`} className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                    Scan
                </Link>
            </div>
        </li>)}
    </ul>

}