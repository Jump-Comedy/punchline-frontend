"use client";
import { PageName } from "@components/page-name";
import { useGetReturnsQuery } from "@store/apiSlice";
import TableWrapper from "@components/tables/table-wrapper";
import TableColumn from "@components/tables/table-column";
import CustomerBasicInfo from "@components/customer-basic-info";
import { formatDate } from "@jumpcomedy/utils";
import { formatAmount } from "@utils/price";
import { RefundTabs } from "@components/refund-tabs";
import TableLink from "@components/tables/table-link";
import Link from "next/link";
import { useDocumentTitle } from "usehooks-ts";
import useLiveViewUrl from "@hooks/create-liveview-url";

export default function Page() {
  useDocumentTitle("Requested Refunds");

  const { data: returns } = useGetReturnsQuery("requested");

  const { createLiveViewUrl } = useLiveViewUrl();

  if (!returns || !returns.items || !createLiveViewUrl)
    return <div>Loading...</div>;
  return (
    <>
      <PageName title={"Requested Refunds"} />
      <p className={"mb-2"}>
        This page shows refunds that customers have requested. To issue refunds
        that the customer has not initiated,{" "}
        <Link href={createLiveViewUrl("/live/orders")} className={"link"}>
          click here
        </Link>{" "}
        and find the order to refund.
      </p>
      <RefundTabs activeId={"refunds-requested"} />
      {returns.items && returns.items.length !== 0 ? (
        <TableWrapper>
          <thead className="bg-gray-50">
            <TableColumn heading={true}>Order ID</TableColumn>
            <TableColumn heading={true}>Event</TableColumn>
            <TableColumn heading={true}>Customer</TableColumn>
            <TableColumn heading={true}>Amount</TableColumn>
            <TableColumn heading={true}>Issue Refund</TableColumn>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {returns.items.map((r) => (
              <tr key={r.id}>
                <TableColumn>
                  <TableLink href={`/admin/analytics/orders/${r.order.id}`}>
                    {r.order.display_id}
                  </TableLink>
                </TableColumn>
                <TableColumn>
                  {r.items.map((r) => (
                    <div key={r.item_id}>
                      {r.item.title} / {formatDate(r.item.variant?.startsAt)}
                      <div className={"text-gray-500"}>
                        Quantity: {r.requested_quantity}
                      </div>
                    </div>
                  ))}
                </TableColumn>
                <TableColumn>
                  <CustomerBasicInfo customer={r.order.customer} />
                </TableColumn>
                <TableColumn>
                  {formatAmount(r.order.currency_code, r.refund_amount)}
                </TableColumn>
                <TableColumn>
                  <Link
                    href={createLiveViewUrl(
                      `/live/admin/orders/${r.order_id}/refund?return_id=${r.id}`,
                    )}
                    className={"btn btn-primary btn-sm"}
                  >
                    Start Refund
                  </Link>
                </TableColumn>
              </tr>
            ))}
          </tbody>
        </TableWrapper>
      ) : (
        <div>No requested returns exist.</div>
      )}
    </>
  );
}
