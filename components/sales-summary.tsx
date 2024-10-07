import { formatAmount } from "../utils/price";
import EmptyListState from "./empty-list-state";
import { FaCircleMinus, FaCirclePlus } from "react-icons/fa6";
import { FaCheckCircle } from "react-icons/fa";
import TableWrapper from "./tables/table-wrapper";
import TableColumn from "./tables/table-column";
import React, { useState } from "react";
import { formatDate } from "@jumpcomedy/utils";

const itemName = (item: any) => (
  <div className={"flex flex-col"}>
    <div className={"text-lg font-bold"}>{item.productTitle}</div>
    <div className={"text-gray-500"}>{formatDate(item.showtime)}</div>
    {item.variantTitle && item.variantTitle !== formatDate(item.showtime) && (
      <div className={"text-gray-500"}>{item.variantTitle}</div>
    )}
  </div>
);

const summary = (item: any) => (
  <div
    className={"flex bordered border-2 rounded-xl p-4 max-w-sm flex-col"}
    key={item.id}
  >
    {itemName(item)}
    <div className={"flex flex-col gap-4 items-start"}>
      <table className={"table table-sm max-w-sm"}>
        <tbody>
          <tr>
            <td className={"pt-4"}>Orders / Tickets </td>
            <td className={"pt-4"}>
              {item.numOrders} / {item.quantity}
            </td>
          </tr>
          {item.numDraftorders !== 0 && item.quantityInDraftOrders !== 0 && (
            <tr>
              <td>Free Orders / Tickets </td>
              <td>
                {item.numDraftOrders} / {item.quantityInDraftOrders}
              </td>
            </tr>
          )}
          <tr>
            <td className={"flex gap-x-2 items-center"}>
              <FaCirclePlus className={"text-green-700"} />{" "}
              <div>Gross Sales</div>
            </td>
            <td>{formatAmount(item.currency, item.amount)}</td>
          </tr>
          <tr>
            <td className={"flex gap-x-2 items-center"}>
              <FaCirclePlus className={"text-green-700"} />{" "}
              <div>Tax Collected</div>
            </td>
            <td>{formatAmount(item.currency, item.tax)}</td>
          </tr>
          {item.refunds !== 0 && (
            <tr>
              <td className={"flex gap-x-2 items-center"}>
                <FaCircleMinus className={"text-red-400"} /> <div>Refunds</div>
              </td>
              <td>{formatAmount(item.currency, item.refunds)}</td>
            </tr>
          )}
          {item.giftCardTotal !== 0 && (
            <tr>
              <td className={"flex gap-x-2 items-center"}>
                <FaCircleMinus className={"text-red-400"} />{" "}
                <div>Gift Cards</div>
              </td>
              <td>{formatAmount(item.currency, item.giftCardTotal)}</td>
            </tr>
          )}
          {item.discounts !== 0 && (
            <tr>
              <td className={"flex gap-x-2 items-center"}>
                <FaCircleMinus className={"text-red-400"} />{" "}
                <div>Discounts</div>
              </td>
              <td>{formatAmount(item.currency, item.discounts)}</td>
            </tr>
          )}
          {item.payoutFees !== 0 && (
            <tr>
              <td className={"flex gap-x-2 items-center"}>
                <FaCircleMinus className={"text-red-400"} />{" "}
                <div>Payout Fees</div>
              </td>
              <td>
                <div className={"flex items-center gap-x-2"}>
                  <div>{formatAmount(item.currency, item.payoutFees)}</div>
                  <a
                    className={"text-xs text-gray-400"}
                    href={
                      "https://docs.jumpcomedy.com/service-fees/#optional-payout-service-fees"
                    }
                  >
                    Avoid
                  </a>
                </div>
              </td>
            </tr>
          )}
          <tr className={"bg-green-200"}>
            <td className={"flex gap-x-2 items-center font-bold"}>
              <FaCheckCircle className={"text-green-700 font-bold"} />{" "}
              <div>Payable</div>
            </td>
            <td className={"font-bold"}>
              {formatAmount(item.currency, item.payable)}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
);

export default function SalesSummary({
  items,
  condensed = false,
}: {
  items: any;
  condensed?: boolean;
}) {
  const [currentItem, setCurrentItem] = useState<any>();
  return (
    <>
      {items.length !== 0 ? (
        !condensed ? (
          <div className={"flex flex-col sm:flex-row flex-wrap gap-4"}>
            {items.map((item: any) => (
              <React.Fragment key={item.id}>{summary(item)}</React.Fragment>
            ))}
          </div>
        ) : (
          <div>
            <TableWrapper>
              <thead className="bg-gray-50">
                <TableColumn heading={true}>Event</TableColumn>
                <TableColumn heading={true}>Payable</TableColumn>
                <TableColumn heading={true}>Orders</TableColumn>
                <TableColumn heading={true}>Tickets</TableColumn>
                <TableColumn heading={true}>Detail</TableColumn>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {items.map((item: any) => (
                  <tr key={item.id}>
                    <TableColumn>{itemName(item)}</TableColumn>
                    <TableColumn>
                      {formatAmount(item.currency, item.payable)}
                    </TableColumn>
                    <TableColumn>{item.numOrders}</TableColumn>
                    <TableColumn>{item.quantity}</TableColumn>
                    <TableColumn>
                      <button
                        className={"btn btn-xs btn-primary"}
                        onClick={() => setCurrentItem(item)}
                      >
                        View Detail
                      </button>
                    </TableColumn>
                  </tr>
                ))}
              </tbody>
            </TableWrapper>
          </div>
        )
      ) : (
        <EmptyListState
          list={items}
          message={
            "There are no orders yet. As soon as one comes in, you'll see information here."
          }
        />
      )}

      {currentItem && (
        <dialog className="modal modal-open">
          <div className="modal-box max-w-sm">
            <div className={"flex flex-col gap-y-2"}>
              <div>{summary(currentItem)}</div>
              <button className="btn" onClick={() => setCurrentItem(undefined)}>
                Close
              </button>
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}
