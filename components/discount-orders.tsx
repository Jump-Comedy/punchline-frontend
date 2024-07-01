"use client";
import {
  useGetDiscountQuery,
  useGetOrdersByDiscountIdQuery,
} from "@store/apiSlice";
import OrderList from "@components/order-list";

export default function DiscountOrders({ discountId }: { discountId: string }) {
  const { data: orders } = useGetOrdersByDiscountIdQuery(discountId);
  const { data: discount } = useGetDiscountQuery(discountId);

  if (!orders || !discount) return <div>Loading...</div>;

  return <OrderList orders={orders} />;
}
