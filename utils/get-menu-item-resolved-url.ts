import { MenuItem } from "@models/models";

export default function getMenuItemResolvedUrl(menu_item: MenuItem) {
  if (menu_item.page) {
    return `/${menu_item.page.slug}`;
  } else {
    return menu_item.url;
  }
}
