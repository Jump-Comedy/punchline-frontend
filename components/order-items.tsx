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
    <>
      {order.items.map((item) => (
        <div
          key={item.id}
          className="py-10 border-b border-gray-200 flex space-x-6"
        >
          {item.variant.product.thumbnail && (
            <Image
              width={300}
              height={200}
              alt={"Product Image"}
              src={item.variant.product.thumbnail as string}
              className="flex-none w-20 h-20 object-center object-cover bg-gray-100 rounded-lg sm:w-40 sm:h-40"
            />
          )}
          <div className="flex-auto flex flex-col">
            <div>
              <h4 className="font-medium text-gray-900">
                <Link href={`/e/${item.variant.product.handle}`}>
                  {item.variant.product.title}
                </Link>
              </h4>
              <p className="mt-2 text-sm text-gray-600">
                {item.variant.product.description}
              </p>
            </div>
            <div className="mt-6 flex-1 flex items-end">
              <dl className="flex text-sm divide-x divide-gray-200 space-x-4 sm:space-x-6">
                <div className="flex">
                  <dt className="font-medium text-gray-900">Quantity</dt>
                  <dd className="ml-2 text-gray-700">{item.quantity}</dd>
                </div>
                <div className="pl-4 flex sm:pl-6">
                  <dt className="font-medium text-gray-900">Price</dt>
                  <dd className="ml-2 text-gray-700">
                    {formatRegionAmount(order?.region, item.unit_price)}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
