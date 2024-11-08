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

export default async function RootLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!routing.locales.includes(locale as any)) {
    locale = routing.defaultLocale;
  }
  const messages = await getMessages({ locale });

  return (
    <NextIntlClientProvider messages={messages}>
      <RootWrapper>{children}</RootWrapper>
    </NextIntlClientProvider>
  );
}
