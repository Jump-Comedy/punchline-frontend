import { formatRegionAmount } from "../utils/price";
import Image from "next/image";
import { Order } from "@medusajs/medusa";
import Link from "next/link";

type OrderItemsProps = {
  order: Partial<Order>;
};

export default function OrderItems({ order }: OrderItemsProps) {
  if (!order.items) return <></>;
  return (
    <div className={"flex flex-col gap-1"}>
      {order.items.map((item) => (
        <div
          key={item.id}
          className="flex flex-col md:flex-row md:items-center gap-2 justify-between"
        >
          <div className={"flex gap-2 items-center"}>
            {item.variant.product.thumbnail && (
              <Image
                width={200}
                height={200}
                alt={"Product Image"}
                src={
                  item.variant.thumbnail
                    ? item.variant.thumbnail
                    : (item.variant.product.thumbnail as string)
                }
                className="rounded w-12 h-12"
              />
            )}
            <div>
              <Link href={`/e/${item.variant.product.handle}`}>
                {item.variant.product.title}
              </Link>
            </div>
          </div>
          <div className="flex flex-col md:flex-row gap-x-2">
            <div className="flex gap-2">
              <div className="font-medium text-gray-900">Quantity</div>
              <div className="text-gray-700">{item.quantity}</div>
            </div>
            <div className="flex gap-2">
              <dt className="font-medium text-gray-900">Price</dt>
              <dd className="text-gray-700">
                {formatRegionAmount(order?.region, item.unit_price)}
              </dd>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
