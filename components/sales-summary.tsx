import {toShowtime} from "../utils/date";
import {formatAmount} from "../utils/price";
import EmptyListState from "./empty-list-state";
import {FaCircleMinus, FaCirclePlus} from "react-icons/fa6";
import {FaCheckCircle} from "react-icons/fa";

export default function SalesSummary({items}: any) {
    return <>{items.length !== 0 ? <div className={"flex flex-col sm:flex-row flex-wrap gap-4"}>
            {items.map((item: any) => <div className={"flex bordered border-2 rounded-xl p-4 max-w-sm flex-col"} key={item.id}>
                <div className={"flex flex-col mb-2"}>
                    <div className={"text-lg font-bold"}>{item.productTitle}</div>
                    <div className={"text-gray-500"}>{toShowtime(item.showtime)}</div>
                    {item.variantTitle && item.variantTitle !== toShowtime(item.showtime) && <div className={"text-gray-500"}>{item.variantTitle}</div>}
                </div>
                <div className={"flex flex-col gap-4 items-start"}>
                    <table className={"table table-sm max-w-sm"}>
                        <tbody>
                        <tr>
                            <td className={"pt-4"}>Orders / Tickets </td>
                            <td className={"pt-4"}>{item.numOrders} / {item.quantity}</td>
                        </tr>
                        {item.numDraftorders !== 0 && item.quantityInDraftOrders !== 0  && <tr>
                            <td>Free Orders / Tickets </td>
                            <td>{item.numDraftOrders} / {item.quantityInDraftOrders}</td>
                        </tr>}
                        <tr>
                            <td className={"flex gap-x-2 items-center"}><FaCirclePlus className={"text-green-700"}/>  <div>Gross Sales</div></td>
                            <td>{formatAmount(item.currency, item.amount)}</td>
                        </tr>
                        <tr>
                            <td className={"flex gap-x-2 items-center"}><FaCirclePlus className={"text-green-700"}/>  <div>Tax Collected</div></td>
                            <td>{formatAmount(item.currency, item.tax)}</td>
                        </tr>
                        {item.refunds !== 0 && <tr>
                            <td className={"flex gap-x-2 items-center"}><FaCircleMinus className={"text-red-400"}/> <div>Refunds</div></td>
                            <td>{formatAmount(item.currency, item.refunds)}</td>
                        </tr>}
                        {item.giftCardTotal !== 0 && <tr>
                            <td className={"flex gap-x-2 items-center"}><FaCircleMinus className={"text-red-400"}/>  <div>Gift Cards</div></td>
                            <td>{formatAmount(item.currency, item.giftCardTotal)}</td>
                        </tr>}
                        {item.discounts !== 0 && <tr>
                            <td className={"flex gap-x-2 items-center"}><FaCircleMinus className={"text-red-400"}/> <div>Discounts</div></td>
                            <td>{formatAmount(item.currency, item.discounts)}</td>
                        </tr>}
                        {item.payoutFees !== 0 && <tr>
                            <td className={"flex gap-x-2 items-center"}><FaCircleMinus className={"text-red-400"}/> <div>Payout Fees</div></td>
                            <td><div className={"flex items-center gap-x-2"}><div>{formatAmount(item.currency, item.payoutFees)}</div><a className={"text-xs text-gray-400"} href={"https://docs.jumpcomedy.com/service-fees/"}>Avoid</a></div></td>
                        </tr>}
                        <tr className={"bg-green-200"}>
                            <td className={"flex gap-x-2 items-center font-bold"}><FaCheckCircle className={"text-green-700 font-bold"}/> <div>Payable</div></td>
                            <td className={"font-bold"}>{formatAmount(item.currency, item.payable)}</td>
                        </tr>
                        </tbody>
                    </table>
                </div>
            </div>)}
    </div> : <EmptyListState list={items} message={"There are no orders yet. As soon as one comes in, you'll see information here."}/>}</>
}