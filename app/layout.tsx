"use client";
import {Providers} from "../store/providers";
import '../styles/globals.css'
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import {useAppDispatch} from "../store/store";
import React, {useEffect} from "react";
import {fetchCart} from "../store/cart-slice";
import {usePathname} from "next/navigation";
import {clearMessages} from "../store/messages-slice";
import Script from "next/script";
import {useGetSiteQuery} from "../store/apiSlice";
import {setSite} from "../store/site-slice";

export default function RootLayout({ children }: {
    children: React.ReactNode;
}) {
    return (
        <>
            <Script id={"google-tag-manager"} strategy={"afterInteractive"}>
                {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                })(window,document,'script','dataLayer', '${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID as string}');
                <!-- End Google Tag Manager -->
            `}
            </Script>
        <html lang="en">
        <body>
        <Providers><AppWrapper>{children}</AppWrapper></Providers>
        </body>
        </html>
            </>
    );
}

function AppWrapper({children}: {children: React.ReactNode}) {
    const dispatch = useAppDispatch();
    const {data: site} = useGetSiteQuery(window.location.host)
    const pathname = usePathname();
    useEffect(() => {
        if (site) {
            dispatch(setSite(site))
        }
    }, [site])
    useEffect(() => {
        console.log("fetching cart")
        dispatch(fetchCart())
    }, [])

    useEffect(() => {
        dispatch(clearMessages())
    }, [pathname]);
    return <>{children}</>
}