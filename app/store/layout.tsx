"use client";
import StoreLayout from "../../components/layout/store-layout";
import React, {Suspense} from "react";
import Fallback from "../../components/fallback";

export default function Layout({children}: any) {
    return <Suspense fallback={<Fallback/>}><StoreLayout><div className="max-w-2xl mx-auto pb-24 pt-4 px-4 sm:px-6 lg:max-w-7xl lg:px-8">{children}</div></StoreLayout></Suspense>
}
