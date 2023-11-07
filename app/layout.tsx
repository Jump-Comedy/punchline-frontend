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
import {useLazyGetSiteQuery} from "../store/apiSlice";
import {setSite} from "../store/site-slice";
import {LocationResult} from "../models/models";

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
                function gtag(){dataLayer.push(arguments);}
            `}
            </Script>
            <Script id={"facebook-pixel"} strategy={"afterInteractive"}>
                {`
                   !function(f,b,e,v,n,t,s)
                  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                  n.queue=[];t=b.createElement(e);t.async=!0;
                  t.src=v;s=b.getElementsByTagName(e)[0];
                  s.parentNode.insertBefore(t,s)}(window, document,'script',
                  'https://connect.facebook.net/en_US/fbevents.js');   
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

async function getIpToLocation(): Promise<LocationResult> {
    const result = await fetch('https://pro.ip-api.com/json?key=1F6fHO9M03mcW0O')
    if (result.status === 200) {
        const data = await result.json()
        if (data.status === "success") {
            return data
        }
    }
    throw undefined
}

async function initializeLocation() {
    let locationData: LocationResult
    let locationDataString = localStorage.getItem("location")
    if (!locationDataString) {
        locationData = await getIpToLocation()
        if (locationData) {
            localStorage.setItem("location", JSON.stringify(locationData))
        }
    }
}

function AppWrapper({children}: {children: React.ReactNode}) {
    const dispatch = useAppDispatch();
    const [getSite] = useLazyGetSiteQuery()
    const pathname = usePathname();
    useEffect(() => {
        const load = async () => {
            await initializeLocation()
            const site = {
                logo: 'https://i.imgur.com/aQbAt4c.png',
                enableCustomerLogin: true,
                menu: {
                    main: [
                        {title: 'Events', path: '/'},
                        {title: 'Gift Cards', path: '/gift-cards'},
                        {title: 'About', path: '/features'},
                        {title: 'Comedians', path: '/comedians'},
                        {title: 'Sign Up', path: `https://app.jumpcomedy.com/mct/signup/comics`},
                        {title: 'Manage Events', path: '/admin'},
                    ]
                }
            }
            dispatch(setSite(site))
            dispatch(fetchCart())
        }
        load()
    }, [getSite])

    useEffect(() => {
        dispatch(clearMessages())
    }, [pathname]);
    return <>{children}</>
}