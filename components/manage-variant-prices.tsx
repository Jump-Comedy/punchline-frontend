import { ProductVariant } from "@models/models";
import { formatMoneyAmount } from "@utils/price";

export default function ManageVariantPrices({
  variant,
}: {
  variant: ProductVariant;
}) {
  return (
    <>
      <div className={"modal modal-open"}>
        <div className={"modal-box overflow-visible"}>
          <h3 className={"text-xl font-bold mb-4"}>Manage Prices</h3>
          <table className={"table"}>
            <tbody>
              {variant.prices.map((p) => (
                <tr key={p.id}>
                  <th></th>
                  <td>{formatMoneyAmount(p)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className={"modal-action"}>
            <button className={"btn"}>Close</button>
          </div>
        </div>
      </div>
    </>
  );
}
