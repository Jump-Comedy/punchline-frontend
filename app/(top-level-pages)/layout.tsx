"use client"
import StoreLayout  from "../../app/store/layout"
import AppLayout  from "../../app/layout"
export default function MyLayout({children}: any) {
    return <AppLayout><StoreLayout>{children}</StoreLayout></AppLayout>
}