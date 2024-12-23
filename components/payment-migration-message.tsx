"use client";
import { useSelector } from "react-redux";
import { selectAccount } from "@store/account-slice";
import { useEffect, useState } from "react";
import { useLazyIsPaymentMigrationRequiredQuery } from "@store/adsSlice";
import { Message } from "@components/message";
import Link from "next/link";

export default function PaymentMigrationMessage() {
  const account = useSelector(selectAccount);
  const [get] = useLazyIsPaymentMigrationRequiredQuery();
  const [result, setResult] = useState<boolean>();
  useEffect(() => {
    if (!account) return;
    if (
      window.location.pathname.startsWith("/admin/accounts/payment/tipalti/")
    ) {
      return;
    }
    get(account.id).then((r) => {
      setResult(r.data);
    });
  }, [account]);

  if (!result) return <></>;

  return (
    <div className={"my-4"}>
      <Message
        message={
          <div>
            All events after January 1, 2025 will be paid directly to your bank
            account, PayPal etc. (not Stripe).{" "}
            <Link
              className={"link font-semibold"}
              href={"/admin/accounts/payment/tipalti/entity-info"}
            >
              Please setup your payment information by clicking here
            </Link>
            .
          </div>
        }
        type={"warning"}
        title={"Payment Method Update Needed"}
      />
    </div>
  );
}
