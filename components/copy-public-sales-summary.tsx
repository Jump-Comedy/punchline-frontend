import CopyUrl from "@components/copy-url";
import * as React from "react";
import { useLazyEncryptStringQuery } from "@store/apiSlice";
import { useEffect, useState } from "react";

export default function CopyPublicSalesSummary({
  productId,
}: {
  productId: string;
}) {
  const [encryptString] = useLazyEncryptStringQuery();
  const [encryptedProductId, setEncryptedProductId] = useState("");

  useEffect(() => {
    const load = async () => {
      const result = (await encryptString(productId)).data?.value;
      setEncryptedProductId(result as string);
    };
    load();
  }, [productId, encryptString]);

  if (!encryptedProductId) return <div>Loading...</div>;
  return (
    <CopyUrl
      path={`/store/product/${encodeURIComponent(encryptedProductId)}/sales-summary`}
    >
      <div className={"btn btn-primary btn-sm"}>
        Copy Public Sales Summary Link
      </div>
    </CopyUrl>
  );
}
