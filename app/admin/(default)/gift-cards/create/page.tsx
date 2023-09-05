"use client"
import {PageName} from "../../../../../components/page-name";
import useProductCategories from "../../../../../hooks/product-categories";
import * as React from "react";
import GiftCardFormFields, {GiftCardValues} from "../../../../../components/gift-card-form-fields";

export default function Page() {
    const productCategories = useProductCategories()
    async function createHandler(values: GiftCardValues) {

    }

    if (!productCategories) return <div>Loading...</div>
    return <>
        <PageName title={"Create Gift Card"}/>
        <GiftCardFormFields submitButtonText={"Create Gift Card"} onSubmit={createHandler} initialValues={ {
        status: 'draft',
        title: '',
        thumbnail: 'https://i.imgur.com/lfMwt5s.png',
        denominations: [{value: 50}]
    } }/>
    </>
}