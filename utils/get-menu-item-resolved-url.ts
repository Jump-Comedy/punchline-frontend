"use client";
import { Brand, MenuItem } from "@models/models";

export default function getMenuItemResolvedUrl(
  brand: Brand,
  menu_item: MenuItem,
) {
  if (menu_item.page) {
    if (isRootDomain()) {
      return `/b/${brand.slug}/${menu_item.page.slug}`;
    } else {
      return `/${menu_item.page.slug}`;
    }
  } else {
    return menu_item.url;
  }
}

function isRootDomain() {
  return (
    location.protocol + "//" + location.host ===
    (process.env.NEXT_PUBLIC_ROOT_DOMAIN as string)
  );
}
