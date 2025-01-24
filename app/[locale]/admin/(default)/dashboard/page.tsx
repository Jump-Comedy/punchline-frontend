"use client";
import Link from "next/link";
import { PageNameNew } from "@components/page-name-new";
import { useGetFavoritesQuery } from "@store/apiSlice";
import React, { useEffect } from "react";
import MiniAdminProductView from "@components/mini-admin-product-view";
import RecentReviews from "@components/recent-reviews";
import { useDocumentTitle } from "usehooks-ts";
import useBrands from "@hooks/brands";
import { Brand } from "@models/models";
import CreateEvent from "@components/create-event";
import CardText from "@components/card-text";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import useLiveViewUrl from "@hooks/create-liveview-url";
import { useFeatureFlagEnabled } from "posthog-js/react";
import { useRouter } from "next/navigation";

function getBrandUrl(b: Brand) {
  return b.domain ? b.domain : `https://www.jumpcomedy.com/b/${b.slug}`;
}
export default function Page() {
  useDocumentTitle("Dashboard");
  const { brands } = useBrands();
  const { data: favorites, refetch: refetchFavorites } = useGetFavoritesQuery();
  const { createLiveViewUrl } = useLiveViewUrl();
  const flagEnabled = useFeatureFlagEnabled("new-dashboard");
  const router = useRouter();

  useEffect(() => {
    if (flagEnabled === undefined) return;
    if (flagEnabled) {
      router.push(createLiveViewUrl("/live/dashboard"));
    }
  }, [flagEnabled, router, createLiveViewUrl]);

  if (!favorites || !brands || !createLiveViewUrl || flagEnabled === undefined)
    return <div>Loading...</div>;
  return (
    <>
      <PageNameNew title={"Welcome to Jump!"} />
      <div className={"border-b border-gray-300 my-6"}></div>
      <div className={"flex flex-col gap-y-2"}>
        <div className={"flex gap-2 flex-col md:flex-row flex-wrap"}>
          <CardText title={"Quick Links"}>
            <ul className={"text-sm space-y-1"}>
              <li>
                <a
                  className={"link no-underline hover:underline"}
                  href={createLiveViewUrl("/live/events")}
                >
                  Manage Events
                </a>
              </li>
              <li>
                <Link
                  className={"link no-underline hover:underline"}
                  href={createLiveViewUrl("/live/orders")}
                >
                  Manage Orders
                </Link>
              </li>

              <li>
                <CreateEvent classNames={"link no-underline hover:underline"} />
              </li>
              <li>
                <Link
                  className={"link no-underline hover:underline"}
                  href={"/admin/marketing/campaigns"}
                >
                  Manage Email Campaigns
                </Link>
              </li>
            </ul>
          </CardText>
          {brands.map((b) => (
            <CardText key={b.id} title={"Your Brand"}>
              <div className={"flex flex-col"}>
                <div>
                  <div className={"flex items-center gap-x-2"}>
                    <div className={"text-xs"}>{getBrandUrl(b)}</div>
                    <div>
                      <a href={getBrandUrl(b)} target={"_blank"}>
                        <FaArrowUpRightFromSquare className={"text-xs"} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className={""}>
                <Link
                  className={"link no-underline hover:underline text-sm"}
                  href={`/admin/brands/${b.id}/settings`}
                >
                  Manage Settings (e.g., domains, logo)
                </Link>
              </div>
            </CardText>
          ))}
          {favorites.products && favorites.products.length !== 0 && (
            <CardText title={"Starred Events"}>
              {favorites.products.map((p) => (
                <MiniAdminProductView
                  hidePastShowtimes={true}
                  key={p.id}
                  onFavoriteChange={() => refetchFavorites()}
                  product={p}
                />
              ))}
            </CardText>
          )}
        </div>
        <div className={"w-full md:w-1/2"}>
          <RecentReviews />
        </div>
      </div>
    </>
  );
}
