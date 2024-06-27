import React, { useEffect, useState } from "react";
import { formatAmount } from "@utils/price";
import { ReferralLink } from "@models/models";
import {
  CurrencyResults,
  useLazyGetReferralLinkOrdersQuery,
} from "@store/apiSlice";

export default function ReferralLinkOrderSummary({
  referralLink,
  onClose,
}: {
  referralLink: ReferralLink;
  onClose: () => void;
}) {
  const [getReferralLinkOrders] = useLazyGetReferralLinkOrdersQuery();
  const [currencyResults, setCurrencyResults] = useState<CurrencyResults>();

  useEffect(() => {
    if (!referralLink) return;
    getReferralLinkOrders(referralLink.id).then((r) =>
      setCurrencyResults(r.data),
    );
  }, [referralLink]);

  if (!currencyResults) return <div>Loading...</div>;
  return (
    <>
      <dialog className="modal modal-open">
        <div className="modal-box">
          <h3 className="font-bold text-lg">Order Details</h3>
          <p className="py-4">Order details for {referralLink.name}</p>
          <table className={"table table-xs"}>
            {currencyResults.currencies.map((c) => (
              <React.Fragment key={c.currency}>
                <thead>
                  <tr>
                    <td colSpan={2}>{c.currency.toUpperCase()} Orders</td>
                  </tr>
                  <tr>
                    <th>Order ID</th>
                    <th>Total</th>
                  </tr>
                </thead>
                <tbody>
                  {c.orders.map((o) => (
                    <tr key={o.id}>
                      <td>{o.display_id}</td>
                      <td>{formatAmount(c.currency, o.total)}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <th>Total</th>
                    <th>{formatAmount(c.currency, c.total)}</th>
                  </tr>
                </tfoot>
              </React.Fragment>
            ))}
          </table>

          <div className="modal-action">
            {/* if there is a button in form, it will close the modal */}
            <button className="btn" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
