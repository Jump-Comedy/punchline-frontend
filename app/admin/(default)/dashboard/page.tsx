"use client";
import Link from "next/link";
import { PageNameNew } from "@components/page-name-new";
import { useGetFavoritesQuery } from "@store/apiSlice";
import React from "react";
import MiniAdminProductView from "@components/mini-admin-product-view";
import RecentReviews from "@components/recent-reviews";
import { useDocumentTitle } from "usehooks-ts";

export default function Page() {
  useDocumentTitle("Dashboard");
  const { data: favorites, refetch: refetchFavorites } = useGetFavoritesQuery();
  if (!favorites) return <div>Loading...</div>;
  return (
    <div className={"flex flex-col gap-y-4"}>
      <PageNameNew title={"Welcome to Jump!"} />
      <div className={"flex flex-col gap-y-2"}>
        <div className={"font-bold"}>Quick Links:</div>
        <div className={"flex flex-col md:flex-row gap-2"}>
          <Link className={"btn btn-sm"} href={"/admin/events/upcoming"}>
            Manage Events
          </Link>
          <Link className={"btn btn-sm"} href={"/admin/events/create"}>
            Create Event
          </Link>
          <Link className={"btn btn-sm"} href={"/admin/referrals/links"}>
            Manage Referral Links
          </Link>
          <Link className={"btn btn-sm"} href={"/admin/analytics/orders/find"}>
            Find Order
          </Link>
          <Link className={"btn btn-sm"} href={"/admin/marketing/campaigns"}>
            Manage Email Campaigns
          </Link>
        </div>
      </div>
      <div className={"max-w-lg"}>
        <RecentReviews />
      </div>
      {favorites.products && favorites.products.length !== 0 && (
        <div className={"flex flex-col gap-y-2 max-w-md"}>
          <div className={"font-bold"}>Starred Events:</div>
          {favorites.products.map((p) => (
            <MiniAdminProductView
              key={p.id}
              onFavoriteChange={() => refetchFavorites()}
              product={p}
            />
          ))}
        </div>
      )}
    </div>
  );
}
