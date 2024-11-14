import { useGetTicketSummaryQuery } from "@store/adsSlice";
import { formatDate } from "@jumpcomedy/utils";
import TableLink from "@components/tables/table-link";

export default function TicketSummary({
  product_id,
  onClose,
}: {
  product_id: string;
  onClose: () => void;
}) {
  const { data: summary } = useGetTicketSummaryQuery({ product_id });

  if (!summary) return <div>Loading...</div>;
  return (
    <div>
      <dialog className="modal modal-open">
        <div className="modal-box">
          <div className={"flex justify-between items-center mb-4 "}>
            <h3 className={"font-bold"}>Ticket Summary</h3>
            <button
              type={"button"}
              className={"btn btn-sm"}
              onClick={() => onClose()}
            >
              Close
            </button>
          </div>

          {summary.length !== 0 ? (
            <table className={"table table-xs"}>
              <thead>
                <tr>
                  <th>Show</th>
                  <th>Sold</th>
                  <th>Refunded</th>
                  <th>Net Sold</th>
                  <th>Checked-In</th>
                </tr>
              </thead>
              <tbody>
                {summary.map((item) => (
                  <tr key={item.variant_id}>
                    <td>
                      <TableLink
                        href={`/admin/events/${product_id}/tickets?variant_id=${item.variant_id}`}
                      >
                        {formatDate(item.starts_at)}
                      </TableLink>
                      {item.title && (
                        <div className={"text-xs text-gray-500"}>
                          {item.title}
                        </div>
                      )}
                    </td>
                    <td>{item.total_tickets_sold}</td>
                    <td>{item.total_tickets_refunded}</td>
                    <td>
                      {item.net_tickets_sold}
                      {item.comped_tickets !== 0 && (
                        <div className={"text-xs text-gray-500"}>
                          ({item.comped_tickets} comps)
                        </div>
                      )}
                    </td>
                    <td>{item.tickets_checked_in}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div>No ticket info to show.</div>
          )}
        </div>
      </dialog>
    </div>
  );
}
