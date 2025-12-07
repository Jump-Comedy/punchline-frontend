import "../../styles/globals.css";
import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import React from "react";
import RootWrapper from "@components/root-wrapper";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { routing } from "i18n/routing";
import Script from "next/script";
import { PHProvider } from "@app/providers";
import { Providers } from "@store/providers";

export default async function RootLayout(
  props: {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
  }
) {
  const params = await props.params;

  const {
    locale
  } = params;

  const {
    children
  } = props;

  if (!routing.locales.includes(locale as any)) {
    locale = routing.defaultLocale;
  }
  const messages = await getMessages({ locale });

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
      <html lang="en" data-theme="light">
        <body>
          <NextIntlClientProvider messages={messages}>
            <PHProvider>
              <Providers>
                <RootWrapper>{children}</RootWrapper>
              </Providers>
            </PHProvider>
          </NextIntlClientProvider>
        </body>
      </html>
    </>
  );
}
