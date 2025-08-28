"use client";
import * as React from "react";
import { useCallback, useEffect, useState } from "react";
import {
  defaultPaginationInput,
  PaginationInput,
  usePagination,
} from "@hooks/pagination";
import { Product } from "@models/models";
import { useLazyGetGiftCardProductsToManageQuery } from "@store/apiSlice";
import { useSelector } from "react-redux";
import { selectAccount } from "@store/account-slice";
import TableWrapper from "@components/tables/table-wrapper";
import Image from "next/image";
import TableLink from "@components/tables/table-link";
import ReactPaginate from "react-paginate";
import EmptyListState from "@components/empty-list-state";
import TableColumn from "@components/tables/table-column";
import { PageNameNew } from "@components/page-name-new";
import { formatDate } from "@jumpcomedy/utils";
import DraftStatus from "@components/draft-status";
import CreateGiftCard from "@components/create-gift-card";
import { useDocumentTitle } from "usehooks-ts";
import useLiveViewUrl from "@hooks/create-liveview-url";

export default function Page() {
  useDocumentTitle("Gift Cards & Passes");
  const account = useSelector(selectAccount);
  const [showGiftCardAddModal, setShowGiftCardAddModal] = useState(false);
  const [showPassAddModal, setShowPassAddModal] = useState(false);

  const [getGiftCardProductsToManage] =
    useLazyGetGiftCardProductsToManageQuery();
  const [products, setProducts] = useState<Product[]>();
  const { createLiveViewUrl } = useLiveViewUrl();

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

  if (!products || !createLiveViewUrl) return <div>Loading...</div>;
  return (
    <div>
      <PageNameNew title={"Manage Gift Cards & Passes"}>
        <div className="dropdown dropdown-end">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-primary m-1 btn-sm md:btn-md"
          >
            Create
          </div>
          <ul
            tabIndex={0}
            className="dropdown-content menu bg-base-100 rounded-box z-[1] w-52 p-2 shadow"
          >
            <li>
              {" "}
              <button onClick={() => setShowGiftCardAddModal(true)}>
                Create Gift Card
              </button>
            </li>
            <li>
              <button onClick={() => setShowPassAddModal(true)}>
                Create Pass
              </button>{" "}
            </li>
          </ul>
        </div>
      </PageNameNew>
      {products.length !== 0 ? (
        <>
          <TableWrapper>
            <thead className="bg-gray-50">
              <tr>
                <th></th>
                <TableColumn heading={true}>Name</TableColumn>
                <TableColumn heading={true}>Sales</TableColumn>
                <TableColumn heading={true}>Orders</TableColumn>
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
                      <DraftStatus status={p.status} />
                      <TableLink href={`/admin/gift-cards/${p.id}/edit`}>
                        <span className={"text-lg lg:text-xl"}>{p.title}</span>
                        <div className={"text-xs text-gray-500"}>
                          {formatDate(p.created_at)}
                        </div>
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
                  <TableColumn>
                    <div className={"flex flex-col"}>
                      <TableLink
                        href={createLiveViewUrl(
                          `/live/orders?product_id=${p.id}`,
                        )}
                      >
                        Orders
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
      {showGiftCardAddModal && (
        <CreateGiftCard
          is_pass={false}
          onCancel={() => setShowGiftCardAddModal(false)}
        />
      )}
      {showPassAddModal && (
        <CreateGiftCard
          is_pass={true}
          onCancel={() => setShowPassAddModal(false)}
        />
      )}
    </div>
  );
}
