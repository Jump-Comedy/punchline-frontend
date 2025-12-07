"use client";;
import { use } from "react";
import { useGetProductByEncryptedIdQuery } from "@store/apiSlice";
import TicketList from "@components/ticket-list";
import { PageNameNew } from "@components/page-name-new";

export default function Page(props: any) {
  const params = use(props.params);
  const { data: product } = useGetProductByEncryptedIdQuery(
    params.encryptedProductId,
  );
  if (!product) return <div>Loading...</div>;
  return (
    <div>
      <PageNameNew title={`${product.title} Orders`} />
      <div className={"mb-4"}>
        As this is a shareable page customer information is hidden. To see
        customer details including email addresses,{" "}
        <a
          href={`${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}/mct/login/admin`}
          className={"link"}
        >
          please login
        </a>
        .
      </div>
      <TicketList
        product={product}
        encryptedProductId={params.encryptedProductId}
      />
    </div>
  );
}
