"use client";
import * as React from "react";
import { useCallback, useEffect, useState } from "react";
import {
  defaultPaginationInput,
  PaginationInput,
  usePagination,
} from "@hooks/pagination";
import { Product } from "@models/models";
import { useLazyGetDigitalProductsQuery } from "@store/apiSlice";
import { useSelector } from "react-redux";
import { selectAccount } from "@store/account-slice";
import ReactPaginate from "react-paginate";
import EmptyListState from "@components/empty-list-state";
import TableWrapper from "@components/tables/table-wrapper";
import { PageNameNew } from "@components/page-name-new";
import TableColumn from "@components/tables/table-column";
import { useDocumentTitle } from "usehooks-ts";
import { formatDate } from "@jumpcomedy/utils";
import TableLink from "@components/tables/table-link";
import CreateDigitalProduct from "@components/create-digital-product";
import useLiveViewUrl from "@hooks/create-liveview-url";

export default function Page() {
  useDocumentTitle("Digital Products");
  const [getProducts] = useLazyGetDigitalProductsQuery();
  const account = useSelector(selectAccount);
  const [products, setProducts] = useState<Product[]>();
  const { createLiveViewUrl } = useLiveViewUrl();

  const loadItems = useCallback(
    async (input: PaginationInput) => {
      if (!account) return;
      const products = await getProducts({
        ...input,
        account_id: account ? account.id : "",
      });
      setProducts(products.data?.items as Product[]);
      initialize(products.data?.count as number);
    },
    [getProducts, account],
  );

  const { pageCount, initialize, handlePageChange } = usePagination({
    loadItems,
  });

  useEffect(() => {
    if (!account) return;
    loadItems(defaultPaginationInput);
  }, [getProducts, account, loadItems]);
  if (!products || !createLiveViewUrl) return <div>Loading...</div>;
  return (
    <>
      <PageNameNew title={"Digital Products"}>
        <CreateDigitalProduct classNames={"btn btn-primary btn-sm sm:btn-md"} />
      </PageNameNew>
      <p className={"mb-2"}>
        Digital products allow you to sell anything. If you have ideas on how
        this should work, let us know: info@mycomedytickets.com
      </p>
      {products.length === 0 && (
        <EmptyListState list={products} message={"No digital products exist"} />
      )}
      {products.length !== 0 && (
        <>
          <TableWrapper>
            <thead className="bg-gray-50">
              <tr>
                <TableColumn heading={true}>Title</TableColumn>
                <TableColumn heading={true}>Sales Summary</TableColumn>
                <TableColumn heading={true}>Orders</TableColumn>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {products.map((p) => (
                <tr key={p.id}>
                  <TableColumn>
                    <TableLink href={`/admin/digital-products/${p.id}/edit`}>
                      {p.title}{" "}
                    </TableLink>

                    <div className={"text-gray-500 text-xs"}>
                      {formatDate(p.created_at)}
                    </div>
                  </TableColumn>
                  <TableColumn>
                    {" "}
                    <TableLink
                      href={`/admin/digital-products/${p.id}/sales-summary`}
                    >
                      Sales Summary
                    </TableLink>
                  </TableColumn>
                  <TableColumn>
                    {" "}
                    <TableLink
                      href={createLiveViewUrl(
                        `/live/orders?product_id=${p.id}`,
                      )}
                    >
                      Orders
                    </TableLink>
                  </TableColumn>
                </tr>
              ))}
            </tbody>
          </TableWrapper>
          <div>
            <ReactPaginate
              onPageChange={handlePageChange}
              pageRangeDisplayed={5}
              pageCount={pageCount}
            />
          </div>
        </>
      )}
    </>
  );
}
