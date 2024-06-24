"use client";
import {
  DeferredPaymentAmount,
  PaymentTransactionStatus,
  Product,
  ProductVariant,
  VariantPaymentAmounts,
} from "../../../../../models/models";
import { useLazyGetProfitSharingVariantPaymentAmountsQuery } from "../../../../../store/apiSlice";
import { useAccount } from "../../../../../hooks/account";
import * as React from "react";
import { useEffect, useState } from "react";
import { ReferralTabs } from "../../../../../components/referral-tabs";
import { PageNameNew } from "../../../../../components/page-name-new";
import { getVariantShowtimeOnly } from "../../../../../components/variant-info";
import { formatAmount } from "../../../../../utils/price";
import TableWrapper from "../../../../../components/tables/table-wrapper";
import TableColumn from "../../../../../components/tables/table-column";
import SmallEventThumbnail from "../../../../../components/small-event-thumbnail";

const printAmounts = (
  amounts: DeferredPaymentAmount[],
  variant: ProductVariant,
  typeLabel: string,
) => {
  return (
    <>
      {amounts.map((a) => (
        <React.Fragment key={a.type}>
          {a.amounts.map((amount) => (
            <tr key={amount.currency + a.type}>
              <TableColumn>
                <SmallEventThumbnail product={variant.product as Product} />
              </TableColumn>
              <TableColumn>
                <div className={"flex-col flex"}>
                  <div>{variant.product.title}</div>
                  <div className={"text-xs"}>
                    {getVariantShowtimeOnly(variant)}
                  </div>
                </div>
              </TableColumn>
              <TableColumn>
                {a.type === PaymentTransactionStatus.settled ? "Yes" : "No"}
              </TableColumn>
              <TableColumn>{typeLabel}</TableColumn>
              <TableColumn>
                {formatAmount(amount.currency, amount.amount)}
              </TableColumn>
            </tr>
          ))}
        </React.Fragment>
      ))}
    </>
  );
};
export default function Page() {
  const { account } = useAccount();
  const [getPayments] = useLazyGetProfitSharingVariantPaymentAmountsQuery();
  const [payments, setPayments] = useState<VariantPaymentAmounts[]>();

  useEffect(() => {
    if (!account) return;
    getPayments(account.id).then((r) => setPayments(r.data));
  }, [account, getPayments]);

  if (!payments) return <div>Loading...</div>;
  return (
    <div>
      <ReferralTabs activeId={"profit-share"} />
      <PageNameNew title={"Profit Share Summary"} />
      <TableWrapper>
        <thead className="bg-gray-50">
          <th></th>
          <TableColumn heading={true}>Show</TableColumn>
          <TableColumn heading={true}>Paid Out</TableColumn>
          <TableColumn heading={true}>Type</TableColumn>
          <TableColumn heading={true}>Amount</TableColumn>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {payments.map((p) => (
            <React.Fragment key={p.variant.id}>
              {printAmounts(p.amounts, p.variant, "Profit Share")}
              {printAmounts(p.taxAmounts, p.variant, "Tax on Profit Share")}
            </React.Fragment>
          ))}
        </tbody>
      </TableWrapper>
    </div>
  );
}
