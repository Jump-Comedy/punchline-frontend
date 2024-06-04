import { useGetMenuItemsByMenuQuery } from "@store/adsSlice";

export const useMenuItems = (menu_id: string) => {
  const { data, refetch } = useGetMenuItemsByMenuQuery(menu_id);

  return { menu_items: data?.data, refetch } as const;
};
