"use client";
import { useLazyGetProductSalesSummaryQuery } from "@store/apiSlice";
import { PaginationInput, usePagination } from "@hooks/pagination";
import { useState } from "react";
import ReactPaginate from "react-paginate";
import { OrderTabs } from "@components/order-tabs";
import TableActionHeader from "@components/tables/table-action-header";
import SalesSummary from "@components/sales-summary";
import { useSelector } from "react-redux";
import { selectAccount } from "@store/account-slice";
import { useAppDispatch } from "@store/store";
import { setIsLoading } from "@store/site-slice";
import { useDocumentTitle } from "usehooks-ts";
import { useAdminUser } from "@hooks/admin-user";

export default function Page() {
  useDocumentTitle("Sales Summary");

  const account = useSelector(selectAccount);
  const { hasFullPrivilege } = useAdminUser();
  const [getSalesSummary, getSalesSummaryStatus] =
    useLazyGetProductSalesSummaryQuery();
  const [records, setRecords] = useState<any[]>([]);
  const dispatch = useAppDispatch();

  const loadItems = async (input: PaginationInput) => {
    if (!account) return;
    try {
      dispatch(setIsLoading(true));
      const data = (
        await getSalesSummary({ ...input, accountId: account?.id as string })
      ).data;
      dispatch(setIsLoading(false));
      setRecords(data?.items!);
      initialize(data?.count as number);
    } catch (e: any) {
      dispatch(setIsLoading(false));
    }
  };

  const { pageCount, initialize, handlePageChange } = usePagination({
    loadItems,
    dependencies: [account],
  });
  if (getSalesSummaryStatus.isLoading) return <div>Loading...</div>;
  return (
    <>
      <TableActionHeader
        title={"Sales Summary"}
        description={"Tickets sold and revenue for each event."}
      />
      <OrderTabs activeId={"sales-summary"} />
      {hasFullPrivilege() && (
        <>
          {records && records.length !== 0 ? (
            <>
              <SalesSummary condensed={false} items={records} />
            </>
          ) : (
            <div className={"mt-2"}>No orders found.</div>
          )}
          <ReactPaginate
            onPageChange={handlePageChange}
            pageRangeDisplayed={5}
            pageCount={pageCount}
          />
        </>
      )}
    </>
  );
}
