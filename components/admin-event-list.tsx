"use client";
import {
  useCloneEventMutation,
  useDeleteProductMutation,
  useLazyGetProductQuery,
} from "../store/apiSlice";
import { useAppDispatch } from "../store/store";
import { addError, addSuccess } from "../store/messages-slice";
import * as React from "react";
import { useEffect, useState } from "react";
import { EventListFilterTypes, Product } from "../models/models";
import TableColumn from "./tables/table-column";
import TableLink from "./tables/table-link";
import TableWrapper from "./tables/table-wrapper";
import EmptyListState from "./empty-list-state";
import { selectAccount } from "../store/account-slice";
import { useSelector } from "react-redux";
import { formatDate } from "@jumpcomedy/utils";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { scrollToTop } from "../utils/scroll-to-top";
import { EventFilterTabs } from "./events-filter-tab";
import { PageNameNew } from "./page-name-new";
import { FaSearch } from "react-icons/fa";
import SearchBox from "./search-box";
import { FaCircleInfo, FaX } from "react-icons/fa6";
import Favorite from "./favorite";
import MiniAdminProductView from "./mini-admin-product-view";
import ConfirmPromptButton from "./confirm-prompt-button";
import { conslidatedShowtimesDisplay } from "./variant-info";
import DraftStatus from "./draft-status";
import SmallEventThumbnail from "./small-event-thumbnail";
import CreateEvent from "@components/create-event";
import toast from "react-hot-toast";
import usePaginationContext from "@hooks/pagination-params";
import useAdminEvents from "@hooks/admin-events";
import PaginationControls from "@components/pagination-controls";
import TicketSummary from "@components/ticket-summary";
import usePlatformUrl from "@hooks/platform-url";

const md5 = require("md5");

function getCampaignLink(
  productId: string,
  campaignId: string,
  status: string,
) {
  if (!status || status === "scheduled") {
    return `/admin/events/${productId}/promote?campaignId=${campaignId}`;
  } else if (status === "sent") {
    return `/admin/events/${productId}/promote/${campaignId}/finished`;
  } else {
    return "";
  }
}

export default function AdminEventList({
  filterType,
}: {
  filterType: EventListFilterTypes;
}) {
  const [getProduct] = useLazyGetProductQuery();

  const dispatch = useAppDispatch();
  const account = useSelector(selectAccount);
  const [product, setProduct] = useState<Product>();
  const [showCampaignsModal, setShowCampaignsModal] = useState(false);
  const router = useRouter();
  const [showSearchBox, setShowSearchBox] = useState(false);
  const [ticket_summary_product, setTicketSummaryProduct] = useState<Product>();
  const { makeUrl } = usePlatformUrl();

  const pagination = usePaginationContext();
  const {
    events: products,
    event_stats,
    metadata,
    refetch,
  } = useAdminEvents(
    { filter_type: filterType, load_stats: true },
    pagination.pagination_params,
  );

  useEffect(() => {
    scrollToTop();
  }, [products]);

  const [deleteProduct] = useDeleteProductMutation();
  const [cloneEvent] = useCloneEventMutation();

  const deleteProductHandler = async (id: string) => {
    await deleteProduct(id).unwrap();
    dispatch(addSuccess("Product deleted"));
    refetch();
  };

  const cloneProductHandler = async (e: any, productId: string) => {
    e.preventDefault();
    try {
      await cloneEvent(productId).unwrap();
      toast.success("Event cloned");
      refetch();
    } catch (e: any) {
      dispatch(addError(e.data.error));
      window.scrollTo(0, 0);
    }
  };

  const promoteHandler = async (e: any, productId: string) => {
    e.preventDefault();
    try {
      const product = await getProduct({ product_id: productId }).unwrap();
      if (product.campaigns.length > 0) {
        setProduct(product);
        setShowCampaignsModal(true);
      } else {
        router.push(`/admin/events/${productId}/promote`);
      }
    } catch (e: any) {
      dispatch(addError(e.data.error));
    }
  };

  if (!products) return <div>Loading...</div>;

  function getMoreDropDown(p: Product, options: { skipStyling: boolean }) {
    return (
      <div className={`dropdown dropdown-end`}>
        <label
          tabIndex={0}
          className={`${options.skipStyling ? "" : "btn btn-ghost btn-sm m-1"}`}
        >
          Options
        </label>
        <ul
          tabIndex={0}
          className="dropdown-content z-[1000] menu p-2 shadow bg-base-200 rounded-box w-64"
        >
          {makeUrl && (
            <li>
              <TableLink
                href={"#"}
                onClick={(e: any) => {
                  e.preventDefault();
                  navigator.clipboard.writeText(makeUrl(`/e/${p.handle}`));
                  toast.success("Copied URL!");
                }}
              >
                Copy Event URL
              </TableLink>
            </li>
          )}
          <li>
            <TableLink href={`/admin/events/${p.id}/sales-summary`}>
              Sales Summary
            </TableLink>
          </li>
          <li>
            <TableLink href={`/admin/events/${p.id}/discounts`}>
              Promo Codes
            </TableLink>
          </li>
          <li>
            <TableLink href={`/admin/events/${p.id}/reviews`}>
              Reviews
            </TableLink>
          </li>
          <li>
            <TableLink href={`/admin/events/${p.id}/payments`}>
              Payments
            </TableLink>
          </li>
          <li>
            <TableLink href={`/admin/events/${p.id}/email`}>
              Send Email
            </TableLink>
          </li>
          <li>
            <TableLink href={`/admin/events/${p.id}/draft-orders`}>
              Comp Tickets
            </TableLink>
          </li>
          {p.gigSheetTemplates.length !== 0 && (
            <li>
              <TableLink
                href={`/admin/events/${p.id}/gig-sheets?${p.gigSheetTemplates.map((t) => `templateId=${t.id}`).join("&")}`}
              >
                Gig Sheets
              </TableLink>
            </li>
          )}
          <li>
            <TableLink onClick={(e: any) => promoteHandler(e, p.id)} href={`#`}>
              Create Email Campaign
            </TableLink>
          </li>
          <li>
            <TableLink href={`/admin/events/${p.id}/notifications`}>
              Notifications
            </TableLink>
          </li>
          <li>
            <TableLink href={`/admin/events/${p.id}/refund`}>
              Mass Refund
            </TableLink>
          </li>
          <li>
            <TableLink href={`/admin/events/${p.id}/scan`}>
              Scan Tickets
            </TableLink>
          </li>
          <li>
            <TableLink href={`/admin/events/${p.id}/referrers`}>
              Web Analytics
            </TableLink>
          </li>
          <li>
            <TableLink href={`/admin/events/${p.id}/charts`}>Charts</TableLink>
          </li>
          <li>
            <TableLink
              href={"#"}
              onClick={(e: any) => cloneProductHandler(e, p.id)}
            >
              Clone
            </TableLink>
          </li>
          <li>
            <TableLink href={`/admin/events/${p.id}/pre-sale-signups`}>
              Pre-Sale Signups
            </TableLink>
          </li>
          <li>
            <ConfirmPromptButton
              classNames={"text-indigo-600 hover:text-indigo-900"}
              buttonLabel={"Delete"}
              onConfirm={() => deleteProductHandler(p.id)}
            />
          </li>
        </ul>
      </div>
    );
  }

  if (!account) return <div>Loading...</div>;
  return (
    <>
      <PageNameNew title={"Manage Events"}>
        <div className={"flex gap-x-4 items-center"}>
          <div>
            {!showSearchBox && (
              <button
                onClick={() => setShowSearchBox(true)}
                className={"btn btn-sm sm:btn-md"}
              >
                <span className={"hidden sm:block"}>Search</span>{" "}
                <FaSearch className={"w-4 h-4 text-gray-500"} />
              </button>
            )}
            {showSearchBox && (
              <div className={"flex gap-x-2 items-center hover:cursor-pointer"}>
                <div onClick={() => setShowSearchBox(false)}>
                  <FaX />
                </div>
                <div>
                  <SearchBox
                    filter={`accountIdHash = ${md5(account.id)}`}
                    getSelectableUrl={(result: any) => {
                      return `/admin/events/${result.id}/edit`;
                    }}
                    indexes={["products-admin"]}
                  />
                </div>
              </div>
            )}
          </div>
          {!showSearchBox && (
            <div className={"flex gap-x-2"}>
              <CreateEvent classNames={"btn btn-primary btn-sm sm:btn-md"} />
            </div>
          )}
        </div>
      </PageNameNew>

      <EventFilterTabs activeId={filterType} />

      {products.length !== 0 ? (
        <>
          <div className={"hidden md:block"}>
            <TableWrapper>
              <thead className="bg-gray-50">
                <tr>
                  <th></th>
                  <th></th>
                  <th
                    scope="col"
                    className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6"
                  >
                    Title
                  </th>
                  <TableColumn heading={true} hideOnMobile={true}>
                    Orders
                  </TableColumn>
                  <TableColumn heading={true} hideOnMobile={true}>
                    Tickets
                  </TableColumn>
                  <TableColumn heading={true}>Options</TableColumn>
                  <TableColumn heading={true}>Location</TableColumn>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {products.map((p, product_index) => (
                  <tr key={p.id} className={"overflow-visible"}>
                    <TableColumn>
                      <SmallEventThumbnail product={p} />
                    </TableColumn>
                    <TableColumn>
                      <Favorite
                        resourceId={p.id}
                        resourceType={"product"}
                        active={p.favorites.find((f) => f.product?.id === p.id)}
                      />
                    </TableColumn>
                    <TableColumn>
                      <div className={"flex flex-col"}>
                        <DraftStatus status={p.status} />
                        <TableLink href={`/admin/events/${p.id}/edit`}>
                          <span className={"text-lg lg:text-xl"}>
                            {p.title}
                          </span>
                        </TableLink>
                        <span className={"text-gray-500 font-normal text-xs"}>
                          {conslidatedShowtimesDisplay(p, {
                            hidePast:
                              filterType === EventListFilterTypes.SHOW_UPCOMING,
                          })}
                        </span>
                      </div>
                    </TableColumn>
                    <TableColumn
                      hideOnMobile={true}
                      classnames={"whitespace-nowrap"}
                    >
                      <TableLink href={`/admin/events/${p.id}/orders`}>
                        {event_stats &&
                          event_stats.length === products.length && (
                            <span>
                              {event_stats[product_index].order_count} Orders
                            </span>
                          )}
                      </TableLink>
                    </TableColumn>
                    <TableColumn
                      hideOnMobile={true}
                      classnames={"whitespace-nowrap"}
                    >
                      <div className={"flex gap-x-2"}>
                        <div>
                          <TableLink href={`/admin/events/${p.id}/tickets`}>
                            {event_stats &&
                              event_stats.length === products.length && (
                                <span>
                                  {
                                    event_stats[product_index]
                                      .tickets_sold_count
                                  }{" "}
                                  Tickets
                                </span>
                              )}
                          </TableLink>
                        </div>

                        <button onClick={() => setTicketSummaryProduct(p)}>
                          <FaCircleInfo className={"text-sm text-gray-500"} />
                        </button>
                      </div>
                    </TableColumn>
                    <TableColumn>
                      {getMoreDropDown(p, { skipStyling: false })}
                    </TableColumn>
                    <TableColumn>
                      <span className={"text-gray-500 font-normal"}>
                        {p.venueArrangement.venue.is_virtual ? (
                          p.venueArrangement.venue.description
                        ) : (
                          <>
                            {p.venueArrangement.venue.city && (
                              <>
                                {p.venueArrangement.venue.city.name},{" "}
                                {p.venueArrangement.venue.province}
                              </>
                            )}
                            {!p.venueArrangement.venue.city && (
                              <>
                                {p.venueArrangement.venue.province},{" "}
                                {p.venueArrangement.venue.country}
                              </>
                            )}
                          </>
                        )}
                      </span>
                    </TableColumn>
                  </tr>
                ))}
              </tbody>
            </TableWrapper>
          </div>
          <div className={"md:hidden flex flex-col"}>
            {products.map((p, product_index) => (
              <MiniAdminProductView
                onTicketSummaryClick={() => setTicketSummaryProduct(p)}
                productStats={
                  event_stats && event_stats.length === products.length
                    ? event_stats[product_index]
                    : undefined
                }
                hidePastShowtimes={
                  filterType === EventListFilterTypes.SHOW_UPCOMING
                }
                key={`mapv-${p.id}`}
                product={p}
                showCounts={true}
              >
                <div className={"btn btn-xs"}>
                  {getMoreDropDown(p, { skipStyling: true })}
                </div>
              </MiniAdminProductView>
            ))}
          </div>
          <PaginationControls pagination={pagination} metadata={metadata} />
        </>
      ) : (
        <EmptyListState list={products} message={"No events found."} />
      )}

      <dialog className={`modal ${showCampaignsModal ? "modal-open" : ""}`}>
        <div className="modal-box w-full max-w-xl">
          <div className={"flex items-center"}>
            <p className="py-4 grow">Select a campaign to manage.</p>
            <div className={"grow flex gap-x-4"}>
              <button
                onClick={() => setShowCampaignsModal(false)}
                className="btn btn-sm"
              >
                Close
              </button>
              <Link
                href={`/admin/events/${product?.id}/promote`}
                className="btn-sm btn btn-primary"
              >
                Create New
              </Link>
            </div>
          </div>
          <TableWrapper>
            <thead className="bg-gray-50">
              <TableColumn heading={true}>Created</TableColumn>
              <TableColumn heading={true}>Updated</TableColumn>
              <TableColumn heading={true}>Status</TableColumn>
              <TableColumn heading={true}>View</TableColumn>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {product &&
                product.campaigns.map((c) => (
                  <tr key={c.id}>
                    <TableColumn>{formatDate(c.created_at)}</TableColumn>
                    <TableColumn>{formatDate(c.updated_at)}</TableColumn>
                    <TableColumn>{c.status ? c.status : "draft"}</TableColumn>
                    <TableColumn>
                      <TableLink
                        href={getCampaignLink(product?.id, c.id, c.status)}
                      >
                        View
                      </TableLink>
                    </TableColumn>
                  </tr>
                ))}
            </tbody>
          </TableWrapper>
        </div>
      </dialog>
      {ticket_summary_product && (
        <TicketSummary
          product_id={ticket_summary_product.id}
          onClose={() => setTicketSummaryProduct(undefined)}
        />
      )}
    </>
  );
}
