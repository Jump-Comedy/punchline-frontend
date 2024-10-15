import Image from "next/image";
import Link from "next/link";
import { Product, ProductVariant } from "../models/models";
import * as React from "react";
import { conslidatedShowtimesDisplay } from "./variant-info";
import Favorite from "./favorite";
import DraftStatus from "./draft-status";

type MiniAdminProductViewProps = {
  product: Product;
  showCounts?: boolean;
  children?: React.ReactNode;
  onFavoriteChange?: () => void;
  showScanOptionOnly?: boolean;
  productStats?: { order_count: number; tickets_sold_count: number }[];
  hidePastShowtimes: boolean;
  productIndex?: number;
};
export default function MiniAdminProductView({
  productIndex,
  hidePastShowtimes,
  showScanOptionOnly,
  product,
  children,
  showCounts,
  onFavoriteChange,
  productStats,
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
                      <>
                        {" "}
                        {productStats && productIndex && (
                          <>{productStats[productIndex].order_count}</>
                        )}
                      </>
                    ) : (
                      ""
                    )}{" "}
                    Orders
                  </Link>
                </div>
                <div className={"btn btn-xs"}>
                  <Link href={`/admin/events/${product.id}/tickets`}>
                    {showCounts ? (
                      <>
                        {productStats && productIndex && (
                          <>{productStats[productIndex].tickets_sold_count}</>
                        )}
                      </>
                    ) : (
                      ""
                    )}{" "}
                    Tickets
                  </Link>
                </div>
                <div className={"btn btn-xs"}>
                  <Link href={`/admin/events/${product.id}/sales-summary`}>
                    Sales
                  </Link>
                </div>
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
