import { Tab } from "./tabs";
import { Product } from "../models/models";
import Link from "next/link";
import usePlatformUrl from "@hooks/platform-url";
import useLiveViewUrl from "@hooks/create-liveview-url";
import {
  FaBarcode,
  FaBell,
  FaBullseye,
  FaCopy,
  FaDollarSign,
  FaEnvelope,
  FaExternalLinkAlt,
  FaFileAlt,
  FaGift,
  FaGlobe,
  FaImages,
  FaReceipt,
  FaRocket,
  FaStar,
  FaTag,
} from "react-icons/fa";
import { FaBuildingColumns, FaRotateLeft, FaTicket } from "react-icons/fa6";

type EventTabsProps = {
  activeId: string;
  product: Product;
};
export function EventTabs({ product, activeId }: EventTabsProps) {
  const { makeBrandAwareUrl, makeUrl } = usePlatformUrl();
  const { createLiveViewUrl } = useLiveViewUrl();
  if (!makeUrl || !createLiveViewUrl) return <></>;

  const tabs: Tab[] = [
    {
      id: "edit",
      href: makeBrandAwareUrl(product.brand, `/e/${product.handle}`),
      name: "Open Event Page",
      icon: <FaExternalLinkAlt className={"text-pink-500"} />,
    },
    {
      id: "edit",
      href: createLiveViewUrl(`/live/admin/products/${product.id}/edit`),
      name: "Edit Event",
      icon: <FaCopy className={"text-blue-800"} />,
    },
    {
      id: "discounts",
      href: createLiveViewUrl(`/live/events/${product.id}/dashboard`),
      name: "Event Dashboard",
      icon: <FaRocket className={"text-yellow-500"} />,
    },

    {
      id: "discounts",
      href: `/admin/events/${product.id}/discounts`,
      name: "Promo Codes",
      icon: <FaTag className={"text-purple-500"} />,
    },
    {
      id: "draft-orders",
      href: `/admin/events/${product.id}/draft-orders`,
      name: "Comp Tickets",
      icon: <FaGift className={"text-orange-500"} />,
    },
    {
      id: "sales",
      href: createLiveViewUrl(
        `/live/admin/sales-report?product_id=${product.id}`,
      ),
      name: "Sales Report",
      icon: <FaDollarSign className={"text-green-500"} />,
    },
    {
      id: "tickets",
      href: createLiveViewUrl(`/live/events/${product.id}/tickets`),
      name: "Attendee/Ticket List",
      icon: <FaTicket className={"text-pink-500"} />,
    },

    {
      id: "orders",
      href: createLiveViewUrl(`/live/orders?product_id=${product.id}`),
      name: "Orders",
      icon: <FaReceipt className={"text-blue-500"} />,
    },
    {
      id: "reviews",
      href: createLiveViewUrl(`/live/admin/reviews?product_id=${product.id}`),
      name: "Reviews",
      icon: <FaStar className={"text-yellow-500"} />,
    },
    {
      id: "seo",
      href: createLiveViewUrl(`/live/admin/products/${product.id}/seo`),
      name: "SEO Settings",
      icon: <FaGlobe className={"text-green-500"} />,
    },
    {
      id: "email",
      href: `/admin/events/${product.id}/email`,
      name: "Email Ticket Buyers",
      icon: <FaEnvelope className={"text-blue-500"} />,
    },
    {
      id: "promote",
      href: createLiveViewUrl(
        `/live/admin/nextjs-auth-checker?action=create_email_campaign_from_product&product_id=${product.id}`,
      ),
      name: "Create Email Campaign",
      icon: <FaBullseye className={"text-red-500"} />,
    },
    {
      id: "scan",
      href: createLiveViewUrl(
        `/live/admin/events/${product.id}/check-in-tickets/show-picker`,
      ),
      name: "Scan Tickets",
      icon: <FaBarcode className={"text-purple-500"} />,
    },
    {
      id: "images",
      href: createLiveViewUrl(`/live/admin/products/${product.id}/images`),
      name: "Manage Images",
      icon: <FaImages className={"text-red-400"} />,
    },
    {
      id: "notifications",
      href: `/admin/events/${product.id}/notifications`,
      name: "Add Emails To Notify",
      icon: <FaBell className={"text-blue-600"} />,
    },
    {
      id: "cancel-show",
      href: createLiveViewUrl(`/live/admin/events/${product.id}/cancel-event`),
      name: "Cancel & Refund Show",
      icon: <FaRotateLeft className={"text-orange-500"} />,
    },
    {
      id: "payments",
      href: `/admin/events/${product.id}/payments`,
      name: "Pay to a Different Bank",
      icon: <FaBuildingColumns className={"text-gray-500"} />,
    },
  ];
  if (product.gigSheetTemplates.length) {
    tabs.splice(11, 0, {
      id: "gig-sheets",
      href: `/admin/events/${product.id}/gig-sheets?${product.gigSheetTemplates.map((t) => `templateId=${t.id}`).join("&")}`,
      name: "Gig Sheets",
      icon: <FaFileAlt className={"text-gray-500"} />,
    });
  }
  return (
    <div className={"flex just justify-end pr-2"}>
      <div className={"flex flex-col"}>
        <div className="dropdown dropdown-end">
          <label tabIndex={0} className="m-1 btn btn-sm btn-accent">
            Event Options
          </label>
          <ul
            tabIndex={0}
            className="p-1 shadow menu menu-sm dropdown-content z-1 bg-base-200 rounded-box w-64"
          >
            {tabs.map((t) => (
              <li key={t.id}>
                <Link href={t.href} className={"flex flex-row gap-2"}>
                  <div>{t.icon && <div>{t.icon}</div>}</div>
                  <div>{t.name}</div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className={"text-center"}>
          <Link
            target={"_blank"}
            className={"text-xs"}
            href={makeUrl(`/e/${product.handle}`)}
          >
            View Event Page
          </Link>
        </div>
      </div>
    </div>
  );
}
