"use client";
import * as React from "react";
import { useCallback, useEffect, useState } from "react";
import {
  defaultPaginationInput,
  PaginationInput,
  usePagination,
} from "../../../../hooks/pagination";
import { Product } from "../../../../models/models";
import { useLazyGetGiftCardProductsToManageQuery } from "../../../../store/apiSlice";
import { useSelector } from "react-redux";
import { selectAccount } from "../../../../store/account-slice";
import TableActionHeader from "../../../../components/tables/table-action-header";
import TableWrapper from "../../../../components/tables/table-wrapper";
import Image from "next/image";
import TableLink from "../../../../components/tables/table-link";
import ReactPaginate from "react-paginate";
import EmptyListState from "../../../../components/empty-list-state";
import TableColumn from "../../../../components/tables/table-column";

export default function Page() {
  const account = useSelector(selectAccount);

  const [getGiftCardProductsToManage] =
    useLazyGetGiftCardProductsToManageQuery();
  const [products, setProducts] = useState<Product[]>();

  const loadItems = useCallback(
    async (input: PaginationInput) => {
      if (!account) return;
      const products = await getGiftCardProductsToManage({
        ...input,
        accountId: account ? account.id : "",
      });
      setProducts(products.data?.items as Product[]);
      initialize(products.data?.count as number);
    },
    [getGiftCardProductsToManage, account],
  );

  useEffect(() => {
    if (!account) return;
    loadItems(defaultPaginationInput);
  }, [getGiftCardProductsToManage, account, loadItems]);

  const { pageCount, initialize, handlePageChange } = usePagination({
    loadItems,
  });

  if (!products) return <div>Loading...</div>;
  return (
    <div>
      <TableActionHeader
        title={"Manage Gift Cards"}
        description={"A list of all gift cards."}
        linkHref={"/admin/gift-cards/create"}
        linkText={"Create Gift Card"}
      />

      {products.length !== 0 ? (
        <>
          <TableWrapper>
            <thead className="bg-gray-50">
              <tr>
                <th></th>
                <TableColumn heading={true}>Name</TableColumn>
                <TableColumn heading={true}>Sales</TableColumn>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {products.map((p) => (
                <tr key={p.id} className={"overflow-visible"}>
                  <TableColumn>
                    <div className="flex items-center space-x-3">
                      <div className="avatar">
                        <div className="mask mask-squircle w-14 h-14">
                          {p.thumbnail && (
                            <Image
                              src={p.thumbnail}
                              alt={p.title}
                              width={100}
                              height={100}
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  </TableColumn>
                  <TableColumn>
                    <div className={"flex flex-col"}>
                      <TableLink href={`/admin/gift-cards/${p.id}/edit`}>
                        <span className={"text-lg lg:text-xl"}>{p.title}</span>
                      </TableLink>
                    </div>
                  </TableColumn>
                  <TableColumn>
                    <div className={"flex flex-col"}>
                      <TableLink href={`/admin/events/${p.id}/sales-summary`}>
                        Sales Summary
                      </TableLink>
                    </div>
                  </TableColumn>
                </tr>
              ))}
            </tbody>
          </TableWrapper>
          <ReactPaginate
            onPageChange={handlePageChange}
            pageRangeDisplayed={5}
            pageCount={pageCount}
          />
        </>
      ) : (
        <EmptyListState list={products} message={"No gift cards found."} />
      )}
    </div>
  );
}
