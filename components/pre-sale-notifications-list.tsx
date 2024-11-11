import { useGetProductAvailableForSaleSubscriptionsQuery } from "@store/adsSlice";
import TableWrapper from "@components/tables/table-wrapper";
import TableColumn from "@components/tables/table-column";
import { formatDate } from "@jumpcomedy/utils";

export default function PreSaleNotificationsList({
  product_id,
}: {
  product_id: string;
}) {
  const { data: items } =
    useGetProductAvailableForSaleSubscriptionsQuery(product_id);

  if (!items) return <div>Loading...</div>;
  if (items.length === 0) return <div>No items exist.</div>;
  return (
    <div>
      <p>Total of {items.length} items.</p>
      <TableWrapper>
        <thead className="bg-gray-50">
          <TableColumn heading={true}>Email</TableColumn>
          <TableColumn heading={true}>Signed Up</TableColumn>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {items.map((item) => (
            <tr key={item.id}>
              <TableColumn>{item.email}</TableColumn>
              <TableColumn>{formatDate(item.created_at)}</TableColumn>
            </tr>
          ))}
        </tbody>
      </TableWrapper>
    </div>
  );
}
