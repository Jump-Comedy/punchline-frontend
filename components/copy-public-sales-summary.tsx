import CopyUrl from "@components/copy-url";
import * as React from "react";
import { useEncryptStringQuery } from "@store/apiSlice";

export default function CopyPublicSalesSummary({
  productId,
}: {
  productId: string;
}) {
  const { data: freshly_encrypted_product_id } =
    useEncryptStringQuery(productId);

  if (!freshly_encrypted_product_id) return <div>Loading...</div>;
  return (
    <CopyUrl
      path={`/store/product/${encodeURIComponent(freshly_encrypted_product_id.value)}/sales-summary`}
    >
      <div className={"btn btn-primary btn-sm"}>
        Copy Public Sales Summary Link
      </div>
    </CopyUrl>
  );
}
