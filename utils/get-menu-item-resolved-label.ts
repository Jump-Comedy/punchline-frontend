import { MenuItem } from "@models/models";

export default function getMenuItemResolvedLabel(menu_item: MenuItem) {
  if (menu_item.page && !menu_item.label) {
    return menu_item.page.name;
  } else {
    return menu_item.label;
  }
}
