import Script from "next/script";
import { PHProvider } from "@app/providers";
import { Providers } from "@store/providers";
import AppWrapper from "@components/app-wrapper";
import React from "react";

export default function RootWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <PHProvider>
          <Providers>
            <AppWrapper>{children}</AppWrapper>
          </Providers>
        </PHProvider>
      </body>
    </html>
  );
}
