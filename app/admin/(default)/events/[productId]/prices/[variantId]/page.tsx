"use client"
import * as React from "react";
import {useEffect, useState} from "react";
import {MoneyAmount, PriceList} from "@medusajs/medusa";
import {useMedusa} from "../../../../../../../hooks/medusa";
import {formatDate} from "../../../../../../../utils/date";
import PriceListFields from "../../../../../../../components/price-list-fields";
import useProduct from "../../../../../../../hooks/product";
import {PageName} from "../../../../../../../components/page-name";
import "react-datepicker/dist/react-datepicker.css";
import PriceFields from "../../../../../../../components/price-fields";
import {formatMoneyAmount} from "../../../../../../../utils/price";
import {getVariantShowtimeOnly} from "../../../../../../../components/variant-info";
import {Product, ProductVariant} from "../../../../../../../models/models";
import Link from "next/link";
import _ from "lodash";
import {useLazyGetProductQuery} from "../../../../../../../store/apiSlice";
import {useMedusaResponseHandler} from "../../../../../../../hooks/medusa-response-handler";
import {ToastContainer} from "react-toastify";

export default function Page({params}: any) {
    const [getProduct] = useLazyGetProductQuery()
    const [product, setProduct] = useState<Product>()
    const {medusa} = useMedusa()
    const [priceLists, setPriceLists] = useState<PriceList[]>()
    const [priceList, setPriceList] = useState<Partial<PriceList>>()
    const [moneyAmount, setMoneyAmount] = useState<Partial<MoneyAmount>>()
    const [variant, setVariant] = useState<ProductVariant>()
    const [render, setRender] = useState(0)
    useEffect(() => {
        getProduct(params.productId).then(d => setProduct(d.data))
    }, [render])

    useEffect(() => {
        if (!product) return
        const variant = product?.variants.find(v => v.id === params.variantId)
        setVariant(variant)
        const priceLists = _.uniqBy(variant?.prices.filter(p => p.price_list).map(p => p.price_list), (p) => p?.id)
        setPriceLists(priceLists as PriceList[])
    }, [product, render])

    async function deleteMoneyAmount(priceListId: string, priceId: string) {
        await medusa.admin.priceLists.deletePrices(priceListId, {price_ids: [priceId]})
        setRender(r => r + 1)
    }

    const onMoneyAmountSubmit = useMedusaResponseHandler( async (values: MoneyAmount) => {
        if (!values.id) {
            await medusa.admin.priceLists.addPrices(values.price_list_id as string, {
                prices: [{
                    currency_code: values.currency_code,
                    amount: Number(values.amount),
                    variant_id: params.variantId
                }]
            })
            setRender(r => r + 1)
            setMoneyAmount(undefined)
        } else if (values.price_list_id) {
            const priceList = await medusa.admin.priceLists.retrieve(values.price_list_id)
            const price = priceList.price_list.prices.find(p => values.id)
            if (price) {
                price.amount = Number(values.amount)
                price.currency_code = values.currency_code
                await medusa.admin.priceLists.update(values.price_list_id, {
                    prices: [{id: price.id, amount: price.amount, variant_id: params.variantId, currency_code: price.currency_code}]
                })
                setRender(r => r + 1)
                setMoneyAmount(undefined)
            }
        }
    })
    const onPriceListSubmit = useMedusaResponseHandler(async (values: PriceList) => {
        if (!values.id) {
            // @ts-ignore
            await medusa.admin.priceLists.create({...values, description: values.name as string, type: "sale", status: "active", prices: [{
                        currency_code: values.prices[0].currency_code,
                        amount: Number(values.prices[0].amount),
                        variant_id: params.variantId
                    }
                ]
            })
            setRender(r => r + 1)
            setPriceList(undefined)
        } else {
            await medusa.admin.priceLists.update(values.id, {
                ends_at: values.ends_at,
                starts_at: values.starts_at,
                description: values.name as string
            })
            setRender(r => r + 1)
            setPriceList(undefined)
        }
    })

    async function deletePriceList(priceListId: string) {
        await medusa.admin.priceLists.delete(priceListId)
        setRender(r => r + 1)
    }

    if (!priceLists || !product || !variant) return <></>
    return <div>
        <ToastContainer/>
        <div className="text-sm breadcrumbs">
            <ul>
                <li><Link href={"/admin/events"}>Manage Events</Link></li>
                <li><Link href={`/admin/events/${product.id}/edit`}>Edit Event</Link></li>
            </ul>
        </div>
        <PageName title={`Price Lists: ${product.title} / ${getVariantShowtimeOnly(variant)}`}/>
        <div className={"flex justify-end max-w-lg mb-4"}>
            <button className={"btn btn-xs btn-primary"} onClick={() => {
                setPriceList({
                    name: '',
                })
            }
            }>Add Price List
            </button>
        </div>
        {priceLists.length !== 0 ? priceLists.map(priceList => <div key={priceList.id} className={"mb-4 p-4 flex flex-col gap-y-2 max-w-lg bg-gray-100 rounded"}>
                <div className={"flex gap-x-2 justify-between"}>
                    <div className={"text-xl font-bold"}>{priceList.name}</div>
                    <div className={"flex justify-end"}>
                        <button className={"btn btn-xs btn-ghost"} onClick={() => setPriceList(priceList)}>Edit</button>
                        <button className={"btn btn-xs bg-error"} onClick={() => deletePriceList(priceList.id)}>Delete</button>
                    </div>
                </div>
            <div>From <span className={"font-semibold"}>{formatDate(priceList.starts_at as Date)}</span><br/>
                To <span className={"font-semibold"}>{formatDate(priceList.ends_at as Date)}</span></div>
                    <div className={"flex flex-col gap-y-2"}>
                        {priceList.prices && priceList.prices.length !== 0 ? priceList.prices.map(price => <div key={price.id}>
                                <div className={"flex gap-x-2"}>
                                    <div>{formatMoneyAmount(price)}</div>
                                        <button className={"btn btn-xs btn-ghost"} onClick={() => setMoneyAmount(price)}>Edit</button>
                                        <button className={"btn btn-xs btn-error"} onClick={() => deleteMoneyAmount(priceList.id, price.id)}>Delete</button>
                                </div>
                            </div>)
                            : <div className={"grid-cols-4"}>No prices found.</div>}
                        <div className={"flex justify-end"}>
                            <button onClick={() => setMoneyAmount({amount: 0, price_list_id: priceList.id})}
                                    className={"btn btn-xs btn-primary"}>Add Price
                            </button>
                        </div>
                    </div>
            </div>
        ) : <div className={"grid-cols-5"}>No price lists exist.</div>


        }


        {priceList && <div className={"modal modal-open"}>
            <div className={"modal-box"}>
                <PriceListFields onSubmit={onPriceListSubmit} submitButtonText={priceList.id ? 'Save' : 'Create'}
                                 onClose={() => setPriceList(undefined)} initialValues={priceList as PriceList}/>
            </div>
        </div>}

        {moneyAmount && <div className={"modal modal-open"}>
            <div className={"modal-box"}>
                <PriceFields onSubmit={onMoneyAmountSubmit} submitButtonText={moneyAmount.id ? 'Save' : 'Create'}
                             onClose={() => setMoneyAmount(undefined)} initialValues={moneyAmount as MoneyAmount}/>
            </div>
        </div>

        }

    </div>
}