"use client";
import * as React from "react";
import { useRef, useState } from "react";
import { Order } from "@medusajs/medusa";
import {
  useDownloadPdfByOrderIdMutation,
  useLazyGetCustomerOrdersQuery,
  useUpdateProductAttributeMutation,
} from "@store/apiSlice";
import { useStoreUser } from "@hooks/store-user";
import { PaginationInput, usePagination } from "@hooks/pagination";
import ReactPaginate from "react-paginate";
import { formatDate } from "@utils/date";
import { formatAmount } from "@utils/price";
import Link from "next/link";
import LinkButton from "@components/forms/link-button";
import downloadFile from "@utils/download-file";
import { useErrorHandler } from "@hooks/error-handler";

export default function Page() {
  const { customer } = useStoreUser();
  const [getOrdersByCustomerId, result] = useLazyGetCustomerOrdersQuery();
  const [orders, setOrders] = useState<Partial<Order>[]>();
  const [downloadPdfByOrderId] = useDownloadPdfByOrderIdMutation();
  const [updateProductAttribute] = useUpdateProductAttributeMutation();

  const loadItems = async (input: PaginationInput) => {
    if (!customer) return;
    const result = await getOrdersByCustomerId({ input });
    setOrders(result.data?.orders);
    initialize(result.data?.count as number);
  };
  const downloadLinkRef = useRef<any>(null);

  const downloadTickets = useErrorHandler(
    async (orderId: string) => {
      const blobUrl = await downloadPdfByOrderId(orderId).unwrap();
      await downloadFile(blobUrl, `comedy-tickets.pdf`, downloadLinkRef);
      await updateProductAttribute({
        product_id: "prod_01GWJ1GN8Z7TQ4H585CRSP35Q7",
        value: Math.random() + "",
        name: "title",
      }).unwrap();
    },
    { successMessage: "Tickets Downloaded" },
  );

  const { pageCount, initialize, handlePageChange } = usePagination({
    loadItems,
    dependencies: [customer],
  });

  if (!orders || result.isLoading) return <></>;

  return (
    <>
      {!result.isLoading && orders.length === 0 && <p>No orders yet.</p>}
      {!result.isLoading && orders.length !== 0 && (
        <>
          <div className="overflow-x-auto">
            <table className="table w-full">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Date Ordered</th>
                  <th>Total</th>
                  <th>Download Tickets</th>
                  <th>Request Refund</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((item: any) => (
                  <tr key={item.id}>
                    <td>
                      <Link
                        className={"btn btn-link"}
                        href={`/store/account/orders/${item.id}`}
                      >
                        {item.display_id}
                      </Link>
                    </td>
                    <td>{formatDate(item.created_at)}</td>
                    <td>{formatAmount(item.currency_code, item.total)}</td>
                    <td>
                      <button
                        className={"btn btn-sm btn-secondary"}
                        onClick={(e) => downloadTickets(item.id)}
                      >
                        Download PDF
                      </button>
                    </td>
                    <td>
                      <LinkButton
                        href={`/store/account/orders/${item.id}/refund`}
                      >
                        Request Refund
                      </LinkButton>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <a ref={downloadLinkRef}></a>
          <br />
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
