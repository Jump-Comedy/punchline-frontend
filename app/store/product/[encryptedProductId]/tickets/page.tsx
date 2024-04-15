"use client";
import { useGetProductByEncryptedIdQuery } from "@store/apiSlice";
import TicketList from "@components/ticket-list";
import { PageNameNew } from "@components/page-name-new";

export default function Page({ params }: any) {
  const { data: product } = useGetProductByEncryptedIdQuery(
    params.encryptedProductId,
  );
  if (!product) return <div>Loading...</div>;
  return (
    <div>
      <PageNameNew title={`${product.title} Orders`} />
      <TicketList
        product={product}
        encryptedProductId={params.encryptedProductId}
      />
    </div>
  );
}
