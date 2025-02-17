import { Tab } from "./tabs";
import { Product } from "../models/models";
import Link from "next/link";
import usePlatformUrl from "@hooks/platform-url";
import useLiveViewUrl from "@hooks/create-liveview-url";

type EventTabsProps = {
  activeId: string;
  product: Product;
};
export function EventTabs({ product, activeId }: EventTabsProps) {
  const { makeBrandAwareUrl } = usePlatformUrl();
  const { createLiveViewUrl } = useLiveViewUrl();
  if (!makeBrandAwareUrl || !createLiveViewUrl) return <></>;

  const tabs: Tab[] = [
    {
      id: "edit",
      href: `/admin/events/${product.id}/edit`,
      name: "Edit Event",
    },
    {
      id: "orders",
      href: createLiveViewUrl(`/live/orders?product_id=${product.id}`),
      name: "Orders",
    },
    {
      id: "tickets",
      href: createLiveViewUrl(`/live/events/${product.id}/tickets`),
      name: "Tickets",
    },
    {
      id: "sales-summary",
      href: createLiveViewUrl(
        `/live/admin/sales-report?product_id=${product.id}`,
      ),
      name: "Sales (New)",
    },
    {
      id: "sales-summary",
      href: `/admin/events/${product.id}/sales-summary`,
      name: "Sales (Old)",
    },
    {
      id: "discounts",
      href: `/admin/events/${product.id}/discounts`,
      name: "Promo Codes",
    },
    {
      id: "payments",
      href: `/admin/events/${product.id}/payments`,
      name: "Payments",
    },
    {
      id: "email",
      href: `/admin/events/${product.id}/email`,
      name: "Send Email",
    },
    {
      id: "draft-orders",
      href: `/admin/events/${product.id}/draft-orders`,
      name: "Comp Tickets",
    },
    {
      id: "reviews",
      href: `/admin/events/${product.id}/reviews`,
      name: "Reviews",
    },
    {
      id: "promote",
      href: `/admin/events/${product.id}/promote`,
      name: "Create Email Campaign",
    },
    {
      id: "notifications",
      href: `/admin/events/${product.id}/notifications`,
      name: "Notifications",
    },
    {
      id: "mass-refund",
      href: `/admin/events/${product.id}/refund`,
      name: "Mass Refund",
    },
    {
      id: "analytics",
      href: `/admin/events/${product.id}/referrers`,
      name: "Web Analytics",
    },
    {
      id: "scan",
      href: createLiveViewUrl(
        `/live/admin/events/${product.id}/check-in-tickets/show-picker`,
      ),
      name: "Scan Tickets",
    },
    {
      id: "pre-sale-signups",
      href: `/admin/events/${product.id}/pre-sale-signups`,
      name: "Pre-Sale Signups",
    },
  ];
  if (product.gigSheetTemplates.length) {
    tabs.splice(7, 0, {
      id: "gig-sheets",
      href: `/admin/events/${product.id}/gig-sheets?${product.gigSheetTemplates.map((t) => `templateId=${t.id}`).join("&")}`,
      name: "Gig Sheets",
    });
  }
  return (
    <div className={"flex just justify-end pr-2"}>
      <div className={"flex flex-col"}>
        <div className="dropdown dropdown-end">
          <label tabIndex={0} className="m-1 btn">
            Event Options
          </label>
          <ul
            tabIndex={0}
            className="p-2 shadow menu dropdown-content z-[1] bg-base-200 rounded-box w-64"
          >
            {tabs.map((t) => (
              <li key={t.id}>
                <Link href={t.href}>{t.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className={"text-center"}>
          <Link
            target={"_blank"}
            className={"text-xs"}
            href={makeBrandAwareUrl(product.brand, `/e/${product.handle}`)}
          >
            View Event Page
          </Link>
        </div>
      </div>
    </div>
  );
}
