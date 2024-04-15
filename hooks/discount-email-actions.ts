import { useGetDiscountCodeEmailActionsQuery } from "../store/apiSlice";

export default function useDiscountEmailActions(discountId: string) {
  const { data: discountEmailActions, refetch } =
    useGetDiscountCodeEmailActionsQuery(discountId);
  return { discountEmailActions, refetch };
}
