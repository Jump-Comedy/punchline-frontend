"use client";
import { useStoreUser } from "../../../../hooks/store-user";
import Image from "next/image";

export default function Page() {
  const { customer, picture } = useStoreUser();
  if (!customer) return <div>Loading...</div>;
  return (
    <div className="card card-side bg-base-100 shadow-xl p-10">
      {picture && (
        <figure>
          <Image width={100} height={100} src={picture} alt={customer.email} />
        </figure>
      )}
      <div className="card-body">
        <h2 className="card-title">
          {customer?.first_name} {customer?.last_name}
        </h2>
        <p>{customer?.email}</p>
      </div>
    </div>
  );
}
