import { Order } from "@medusajs/medusa";
import OrderItems from "./order-items";
import GridItem from "@components/grid-item";
import { formatRegionAmount } from "@utils/price";
import OrderNotes from "@components/fields/order-notes";

type ViewOrderProps = {
  order: Order;
  onSave?: () => void;
};
export function ViewOrder({ order, onSave }: ViewOrderProps) {
  return (
    <main>
      <GridItem label={"Order Number"}>{order.display_id}</GridItem>
      <GridItem label={"Customer Email"}>{order.email}</GridItem>
      {onSave && (
        <OrderNotes
          order_id={order.id}
          notes={order.notes.length ? order.notes[0].note : ""}
          onSave={() => onSave()}
        />
      )}
      <GridItem label={"Items"}>
        <OrderItems order={order} />
      </GridItem>
      <GridItem label={"Subtotal"}>
        {formatRegionAmount(order.region, order.subtotal)}
      </GridItem>
      {order.shipping_total !== 0 && (
        <GridItem label={"Service Fee"}>
          {formatRegionAmount(order.region, order.shipping_total)}
        </GridItem>
      )}
      {order.discount_total !== 0 && (
        <GridItem label="Discounts">
          <div className="flex gap-x-2" key={"discounts"}>
            <div>-{formatRegionAmount(order.region, order.discount_total)}</div>
            <div>
              {order.discounts.map((d) => (
                <div key={d.id} className={"badge"}>
                  {d.code}
                </div>
              ))}
            </div>
          </div>
        </GridItem>
      )}
      <GridItem label={"Tax Total"}>
        {formatRegionAmount(order.region, order.tax_total)}
      </GridItem>
      {order.gift_card_total !== 0 && (
        <GridItem label="Gift Cards">
          <div className="flex gap-x-2">
            <div>
              -{formatRegionAmount(order.region, order.gift_card_total)}
            </div>
            <div>
              {order.gift_cards.map((d) => (
                <div key={d.id} className={"badge"}>
                  {d.code}
                </div>
              ))}
            </div>
          </div>
        </GridItem>
      )}
      <GridItem label={"Total"}>
        {formatRegionAmount(order.region, order.total)}
      </GridItem>
      {order.refunded_total !== 0 && (
        <GridItem label={"Refunds"}>
          -{formatRegionAmount(order.region, order.refunded_total)}
        </GridItem>
      )}
    </main>
  );
}
