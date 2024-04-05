"use client";
import StoreLayout from "../../components/layout/store-layout";
import React from "react";

export default function Layout({ children }: any) {
  return (
    <StoreLayout>
      <div className="max-w-2xl mx-auto pb-24 pt-4 px-4 sm:px-6 lg:max-w-7xl lg:px-8">
        {children}
      </div>
    </StoreLayout>
  );
}
