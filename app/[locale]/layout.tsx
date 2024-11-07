import "../../styles/globals.css";
import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import React from "react";
import RootWrapper from "@components/root-wrapper";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RootWrapper>{children}</RootWrapper>;
}
