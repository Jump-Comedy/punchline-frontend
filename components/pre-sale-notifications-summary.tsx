import useProductAvailableForSaleSubscriptionsSummary from "@hooks/product-available-for-sale-subscriptions-summary";
import TableWrapper from "@components/tables/table-wrapper";
import TableColumn from "@components/tables/table-column";
import TableLink from "./tables/table-link";

export default function PreSaleNotificationsSummary() {
  const { summary } = useProductAvailableForSaleSubscriptionsSummary();

  if (!summary) return <div>Loading...</div>;
  if (summary.length === 0) return <div>No items exist.</div>;

  return (
    <TableWrapper>
      <thead className="bg-gray-50">
        <TableColumn heading={true}>Event</TableColumn>
        <TableColumn heading={true}>Location</TableColumn>
        <TableColumn heading={true}>Pre-Sale Signup Count</TableColumn>
      </thead>
      <tbody className="divide-y divide-gray-200 bg-white">
        {summary.map((s, index) => (
          <tr key={index}>
            <TableColumn>
              <TableLink
                href={`/admin/events/${s.product_id}/pre-sale-signups`}
              >
                {s.product_title}
              </TableLink>
              <div className={"text-xs- text-gray-500"}>{s.showtimes}</div>
            </TableColumn>
            <TableColumn>{s.location}</TableColumn>
            <TableColumn>{s.subscription_count}</TableColumn>
          </tr>
        ))}
      </tbody>
    </TableWrapper>
  );
}
