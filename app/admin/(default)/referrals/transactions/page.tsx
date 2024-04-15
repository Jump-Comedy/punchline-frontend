"use client";
import {
  defaultPaginationInput,
  PaginationInput,
  usePagination,
} from "../../../../../hooks/pagination";
import * as React from "react";
import { useCallback, useEffect, useState } from "react";
import { ReferralTransaction } from "../../../../../models/models";
import { useGetReferralTransactionsMutation } from "../../../../../store/apiSlice";
import { useSelector } from "react-redux";
import { selectAccount } from "../../../../../store/account-slice";
import ReactPaginate from "react-paginate";
import TableWrapper from "../../../../../components/tables/table-wrapper";
import TableColumn from "../../../../../components/tables/table-column";
import { formatAmount } from "../../../../../utils/price";
import Link from "next/link";
import { ReferralTabs } from "../../../../../components/referral-tabs";
import { PageName } from "../../../../../components/page-name";
import EmptyListState from "../../../../../components/empty-list-state";

export default function Page() {
  const account = useSelector(selectAccount);
  const [referralTransactions, setReferralTransactions] =
    useState<ReferralTransaction[]>();
  const [getReferralTransactions] = useGetReferralTransactionsMutation();

  const loadItems = useCallback(
    async (input: PaginationInput) => {
      if (!account) return;
      const transactions = await getReferralTransactions({
        ...input,
        accountId: account.id,
      }).unwrap();
      setReferralTransactions(transactions.items);
      initialize(transactions.count);
    },
    [setReferralTransactions, account, getReferralTransactions],
  );

  useEffect(() => {
    if (!account) return;
    loadItems(defaultPaginationInput);
  }, [getReferralTransactions, account, loadItems]);

  const { pageCount, initialize, handlePageChange } = usePagination({
    loadItems,
  });

  if (!referralTransactions) return <div>Loading...</div>;
  return (
    <>
      <ReferralTabs activeId={"transactions"} />
      <PageName title={"Transactions"} />
      {referralTransactions.length ? (
        <TableWrapper>
          <thead className="bg-gray-50">
            <tr>
              <TableColumn heading={true}>Amount</TableColumn>
              <TableColumn heading={true}>View Order</TableColumn>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {referralTransactions?.map((t) => (
              <tr key={t.id}>
                <TableColumn>
                  {formatAmount(t.currency, t.payableAmount)}
                </TableColumn>
                <TableColumn>
                  <Link
                    className={"btn-link"}
                    href={`/admin/analytics/orders/${t.lineItem.order_id}`}
                  >
                    View Order
                  </Link>
                </TableColumn>
              </tr>
            ))}
          </tbody>
        </TableWrapper>
      ) : (
        <EmptyListState
          list={referralTransactions}
          message={"No earnings from referrals"}
        />
      )}

      <ReactPaginate
        onPageChange={handlePageChange}
        pageRangeDisplayed={5}
        pageCount={pageCount}
      />
    </>
  );
}
