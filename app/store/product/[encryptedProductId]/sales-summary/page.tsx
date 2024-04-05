"use client";
import { useGetPublicProductSalesSummaryQuery } from "../../../../../store/apiSlice";
import SalesSummary from "../../../../../components/sales-summary";

export default function Page({ params }: any) {
  const { data: items } = useGetPublicProductSalesSummaryQuery(
    params.encryptedProductId,
  );
  if (!items) return <div>Loading..</div>;
  return <SalesSummary items={items} />;
}
