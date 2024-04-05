import { toShowtime } from "../utils/date";
import { formatAmount } from "../utils/price";
import TableWrapper from "./tables/table-wrapper";
import TableColumn from "./tables/table-column";

export default function ProductSalesSummaryTable({ items }: any) {
  return (
    <TableWrapper>
      <thead className="bg-gray-50">
        <tr>
          <TableColumn>Event</TableColumn>
          <TableColumn>Tickets Sold</TableColumn>
          <TableColumn>Sales</TableColumn>
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-200 bg-white">
        {items.map((item: any) => (
          <tr key={item.id}>
            <TableColumn>
              <div className={"break-all"}>{item.product_title}</div>
              <div className={"badge badge-ghost"}>
                {toShowtime(item.variant_title)}
              </div>
            </TableColumn>
            <TableColumn>{item.variants_quantity_sold}</TableColumn>
            <TableColumn>
              {formatAmount(item.currency_code, item.revenue)}
            </TableColumn>
          </tr>
        ))}
      </tbody>
    </TableWrapper>
  );
}
