"use client";
import React from 'react'
import OrderConfirmation from "../../../../../components/order-confirmation";


export default function Page({params}: any) {

    return <div className="max-w-3xl mx-auto"><OrderConfirmation cartId={params.cartId}/></div>

}
