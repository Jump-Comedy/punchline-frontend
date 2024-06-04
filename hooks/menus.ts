import { useGetMenusByBrandQuery } from "@store/adsSlice";

export default function useMenus(brand_id: number) {
  const { data, refetch } = useGetMenusByBrandQuery(brand_id);

  return { menus: data?.data, refetch };
}
