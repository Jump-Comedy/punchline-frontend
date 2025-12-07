"use client";;
import { use } from "react";
import { useGetPublicProductSalesSummaryQuery } from "@store/apiSlice";
import SalesSummary from "@components/sales-summary";

export default function Page(props: any) {
  const params = use(props.params);
  const { data: items } = useGetPublicProductSalesSummaryQuery(
    params.encryptedProductId,
  );
  if (!items) return <div>Loading..</div>;
  return <SalesSummary items={items} />;
}
