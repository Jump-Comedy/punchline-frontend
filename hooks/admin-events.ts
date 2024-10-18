import { PaginationRequest, PaginationResponse } from "@models/pagination";
import { EventListFilterTypes, Product } from "@models/models";
import { useLazyGetProductsToManageQuery } from "@store/adsSlice";
import { useEffect, useState } from "react";
import { useAccount } from "@hooks/account";
import { useGetStatsForProductsMutation } from "@store/apiSlice";

export default function useAdminEvents(
  search_params: {
    filter_type: EventListFilterTypes;
    load_stats?: boolean;
  },
  pagination_params?: PaginationRequest,
) {
  const [getProducts] = useLazyGetProductsToManageQuery();
  const [getStatsForProductsMutation] = useGetStatsForProductsMutation();
  const [render, setRender] = useState(0);
  const [metadata, setMetadata] = useState<PaginationResponse>();

  const [event_stats, setProductStats] =
    useState<{ order_count: number; tickets_sold_count: number }[]>();

  const [events, setEvents] = useState<Product[]>();
  const { account } = useAccount();

  useEffect(() => {
    if (!account) return;

    getProducts({
      ...search_params,
      ...pagination_params,
      account_id: account.id,
    }).then((r) => {
      if (r.data) {
        setEvents(r.data.data);
        setMetadata(r.data.metadata);
        if (search_params.load_stats) {
          getStatsForProductsMutation(
            r.data?.data.map((p: Product) => p.id),
          ).then((r: any) => setProductStats(r.data));
        }
      }
    });
  }, [
    search_params?.load_stats,
    search_params?.filter_type,
    pagination_params?.order_by,
    pagination_params?.after,
    pagination_params?.before,
    pagination_params?.first,
    pagination_params?.last,
    pagination_params?.paginate,
    pagination_params?.order_directions,
    render,
    account,
  ]);

  return {
    events,
    event_stats,
    metadata,
    refetch: () => setRender((r) => r + 1),
  };
}
