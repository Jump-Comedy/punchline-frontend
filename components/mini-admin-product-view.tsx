import Image from "next/image";
import Link from "next/link";
import { Product, ProductVariant } from "../models/models";
import * as React from "react";
import { conslidatedShowtimesDisplay } from "./variant-info";
import Favorite from "./favorite";
import DraftStatus from "./draft-status";
import { FaTicket } from "react-icons/fa6";

type MiniAdminProductViewProps = {
  product: Product;
  showCounts?: boolean;
  children?: React.ReactNode;
  onFavoriteChange?: () => void;
  showScanOptionOnly?: boolean;
  productStats?: { order_count: number; tickets_sold_count: number };
  hidePastShowtimes: boolean;
  onTicketSummaryClick?: (product: Product | undefined) => void;
};
export default function MiniAdminProductView({
  hidePastShowtimes,
  showScanOptionOnly,
  product,
  children,
  showCounts,
  onFavoriteChange,
  productStats,
  onTicketSummaryClick,
}: MiniAdminProductViewProps) {
  return (
    <>
      <div key={`${product.id}-xs`} className={"flex flex-col"}>
        <div className={"flex"}>
          <div className="avatar indicator">
            <span className="indicator-item indicator-bottom mb-2 mr-3">
              <Favorite
                resourceId={product.id}
                resourceType={"product"}
                onSuccess={onFavoriteChange}
                active={product.favorites.find(
                  (f) => f.product?.id === product.id,
                )}
              />
            </span>
            <div className="w-24 rounded">
              {product.thumbnail && (
                <Image
                  src={product.thumbnail}
                  alt={product.title}
                  width={100}
                  height={100}
                />
              )}
            </div>
          </div>
          {showScanOptionOnly && (
            <div className={"flex flex-col p-2 gap-2"}>
              <div>
                <DraftStatus status={product.status} />
                <Link
                  className={"text-blue-700 text-sm font-bold"}
                  href={`/admin/events/${product.id}/scan`}
                >
                  {product.title}
                </Link>
              </div>
              <div className={"text-xs text-gray-500"}>
                {conslidatedShowtimesDisplay(product, {
                  hidePast: hidePastShowtimes,
                })}
              </div>
            </div>
          )}
          {!showScanOptionOnly && (
            <div className={"flex flex-col p-2 gap-2"}>
              <DraftStatus status={product.status} />
              <div>
                <Link
                  className={"text-blue-700 text-sm font-bold"}
                  href={`/admin/events/${product.id}/edit`}
                >
                  {product.title}
                </Link>
              </div>
              <div className={"text-xs text-gray-500"}>
                {conslidatedShowtimesDisplay(product, {
                  hidePast: hidePastShowtimes,
                })}
              </div>
              <div className={"flex gap-x-1"}>
                <div className={"btn btn-xs"}>
                  <Link href={`/admin/events/${product.id}/orders`}>
                    {showCounts ? (
                      <> {productStats && <>{productStats.order_count}</>}</>
                    ) : (
                      ""
                    )}{" "}
                    Orders
                  </Link>
                </div>
                <div className={"flex gap-x-2"}>
                  <Link
                    className={"btn btn-xs"}
                    href={`/admin/events/${product.id}/tickets`}
                  >
                    {showCounts ? (
                      <>
                        {productStats && <>{productStats.tickets_sold_count}</>}
                      </>
                    ) : (
                      ""
                    )}{" "}
                    Tickets
                  </Link>
                  {onTicketSummaryClick && product.variants.length > 1 && (
                    <button onClick={() => onTicketSummaryClick(product)}>
                      <FaTicket className={"text-sm text-gray-500"} />
                    </button>
                  )}
                </div>
                <Link
                  className={"btn btn-xs"}
                  href={`/admin/events/${product.id}/sales-summary`}
                >
                  Sales
                </Link>
                {children}
              </div>
            </div>
          )}
        </div>
      </div>
      <div className={"divider my-0.5"} />
    </>
  );
}
