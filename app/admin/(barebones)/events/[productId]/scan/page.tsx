"use client";
import {
  useCheckInTicketMutation,
  useLazyGetProductQuery,
  useLazyGetProductVariantQuery,
  useLazyGetTicketsQuery,
  useUndoCheckInTicketMutation,
} from "@store/apiSlice";
import * as React from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Product, Ticket, TicketStatus } from "@models/models";
import { toast, ToastContainer } from "react-toastify";
import { ProductVariant } from "@medusajs/medusa";
import Link from "next/link";
import { isProduct } from "@guards/isProduct";
import { toastOptions } from "@utils/toast-options";
import {
  getVariantShowtimeOnly,
  getVariantsShowtimeOnly,
  isUtcShowtimeInFuture,
} from "@components/variant-info";
import { FaCheck, FaExclamation, FaQrcode } from "react-icons/fa";
import { PageName } from "@components/page-name";
import QrScanner from "qr-scanner";
import { v4 as uuidv4 } from "uuid";
import getCustomerName from "@utils/get-customer-name";
import _ from "lodash";
import { useCheckInOrderMutation } from "@store/adsSlice";

export default function Page({ params }: any) {
  let qrScanner: QrScanner;
  const [getTickets] = useLazyGetTicketsQuery();
  const [getProductVariant] = useLazyGetProductVariantQuery();
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [variant, setVariant] = useState<ProductVariant>();
  const [scanAllVariants, setScanAllVariants] = useState(false);
  const searchTermRef = useRef(null);
  const [showScanner, setShowScanner] = useState(false);
  const scannerRef = useRef(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [ticketsScannedFromDevice, setTicketsScannedFromDevice] = useState(0);

  const [checkIn] = useCheckInTicketMutation();
  const [checkInOrder] = useCheckInOrderMutation();
  const [undoCheckIn] = useUndoCheckInTicketMutation();
  const [getProduct] = useLazyGetProductQuery();
  const [product, setProduct] = useState<Product>();

  useEffect(() => {
    const load = async () => {
      const product = await getProduct(params.productId).unwrap();
      if (isProduct(product)) {
        setProduct(product);
        if (product.variants.length === 1) {
          loadVariant(product.variants[0].id);
        }
      }
    };
    load();
  }, [getProduct, params.productId]);

  useEffect(() => {
    if (!tickets) return;
    const count = tickets.filter(
      (t) =>
        t.scannedDeviceId &&
        t.scannedDeviceId === localStorage.getItem("deviceId"),
    ).length;
    setTicketsScannedFromDevice(count);
  }, [tickets]);

  const loadVariant = async (productVariantId: string) => {
    setVariant((await getProductVariant(productVariantId)).data);
    const result = await getTickets({ variantId: productVariantId });
    const tickets = result.data as Ticket[];
    setTickets(tickets);
  };

  const loadAllVariants = async (productId: string) => {
    setVariant(undefined);
    const result = await getTickets({ productId });
    const tickets = result.data as Ticket[];
    setTickets(tickets);
  };

  useEffect(() => {
    if (!scanAllVariants) return;
    loadAllVariants(params.productId);
  }, [scanAllVariants, params.productId]);

  const undoCheckInByTicketId = async (ticketId: string) => {
    try {
      await undoCheckIn({ ticketId }).unwrap();
      if (variant) {
        setTickets(
          (await getTickets({ variantId: variant?.id as string }))
            .data as Ticket[],
        );
      } else {
        setTickets(
          (await getTickets({ productId: params.productId })).data as Ticket[],
        );
      }
    } catch (e: any) {
      toast.warning("Problem undoing check-in", toastOptions);
    }
  };

  const checkInByTicketId = async (
    ticketId: string,
    options?: { from_scanner?: boolean; check_in_order?: boolean },
  ) => {
    try {
      let scannedDeviceId = localStorage.getItem("deviceId");
      if (!scannedDeviceId) {
        scannedDeviceId = uuidv4();
        localStorage.setItem("deviceId", scannedDeviceId);
      }
      let ticketAndStatus: { status: string };
      if (!options?.check_in_order) {
        ticketAndStatus = await checkIn({
          ticketId,
          scannedDeviceId,
        }).unwrap();
      } else {
        ticketAndStatus = await checkInOrder({
          ticket_id: ticketId,
          scanned_device_id: scannedDeviceId,
        }).unwrap();
      }
      if (
        options?.from_scanner &&
        ticketAndStatus.status === TicketStatus.CHECKED.toString()
      ) {
        toast(
          <div
            className={
              "flex flex-col place-content-center h-screen w-screen items-center bg-green-600 text-center"
            }
          >
            <div className={"flex flex-col gap-y-4 items-center"}>
              <div>
                <FaCheck className={"text-9xl text-white"} />
              </div>
              <div className={"text-2xl text-white"}>
                {options.check_in_order
                  ? "Full Order Checked In"
                  : "Single Ticket Checked In"}
              </div>
            </div>
          </div>,
          {
            position: "top-center",
            autoClose: 200,
            hideProgressBar: true,
            progress: undefined,
          },
        );
      } else if (
        (options?.from_scanner &&
          ticketAndStatus.status === "already-checked") ||
        ticketAndStatus.status === "refunded"
      ) {
        toast(
          <div
            className={
              "flex flex-col place-content-center h-screen w-screen items-center bg-yellow-600 text-center"
            }
          >
            <FaExclamation className={"text-9xl text-white"} />
          </div>,
          {
            position: "top-center",
            autoClose: 2000,
            hideProgressBar: true,
            progress: undefined,
          },
        );
      }
      await updateTickets();
    } catch (e: any) {
      toast.error("Ticket not checked in!!! " + e.toString(), toastOptions);
    }
  };

  const updateTickets = async () => {
    if (variant) {
      setTickets(
        (await getTickets({ variantId: variant?.id as string }))
          .data as Ticket[],
      );
    } else {
      setTickets(
        (await getTickets({ productId: params.productId })).data as Ticket[],
      );
    }
  };

  useEffect(() => {
    if (showScanner) {
      initializeScanner();
    } else {
      destroyScanner();
    }
  }, [showScanner]);

  const destroyScanner = () => {
    if (qrScanner) {
      qrScanner.stop();
    }
  };

  const throttledCheckInByTicketId = useCallback(
    _.throttle(checkInByTicketId, 1500, { leading: true, trailing: false }),
    [],
  );

  const initializeScanner = () => {
    qrScanner = new QrScanner(
      scannerRef.current as any,
      async (result: any) => {
        throttledCheckInByTicketId(result.data, {
          from_scanner: true,
          check_in_order: localStorage.getItem("checkInFullOrder") === "true",
        });
      },
      {
        onDecodeError: (result: any) => {
          // ignore this
        },
        maxScansPerSecond: 4,
        highlightScanRegion: true,
        highlightCodeOutline: true,
      },
    );
    qrScanner.start();
  };

  const searchTickets = (e: any) => {
    const searchTermLower = e.target.value.trim().toLowerCase();
    setSearchTerm(searchTermLower);
  };

  const searchFilter = (t: Ticket) => {
    if (!searchTerm) return true;
    return (
      t.order.display_id.toString().toLowerCase().includes(searchTerm) ||
      t.order.customer?.first_name
        ?.toString()
        .toLowerCase()
        .includes(searchTerm) ||
      t.order.customer?.last_name
        ?.toString()
        .toLowerCase()
        .includes(searchTerm) ||
      t.seatAllocation?.seatNumber
        ?.toString()
        .toLowerCase()
        .includes(searchTerm) ||
      t.order.email.toLowerCase().includes(searchTerm) ||
      t.id.slice(-4).toLowerCase().includes(searchTerm)
    );
  };

  if (!product) return <div>Loading...</div>;
  return (
    <>
      {/*
        <div className={"pl-6"}><button onClick={clearSearchTerm} className="btn btn-accent btn-info">Clear Search</button></div>
*/}

      <ToastContainer />
      {(variant || scanAllVariants) && (
        <div className={"scan-container"}>
          <div className={"grid grid-cols-1 p-4 bg-accent"}>
            <PageName title={product.title} />
            <div className={"flex justify-between"}>
              <div
                className={"font-bold leading-7 text-gray-900 tracking-tight"}
              >
                {variant
                  ? getVariantShowtimeOnly(variant)
                  : getVariantsShowtimeOnly(product)}
              </div>
              {product.variants.length > 1 && (
                <div className={"inline-block align-baseline"}>
                  <Link
                    className={"text-xs"}
                    href={"#"}
                    onClick={(e: any) => {
                      e.preventDefault();
                      setVariant(undefined);
                      setScanAllVariants(false);
                    }}
                  >
                    Change
                  </Link>
                </div>
              )}
            </div>
            <div>
              Tickets checked-in from this device: {ticketsScannedFromDevice}
            </div>
            <div>Total Tickets Sold: {tickets.length}</div>
          </div>
          <div className="grid grid-cols-5 gap-4 p-4 items-center">
            <div className={"col-span-4"}>
              <input
                onChange={searchTickets}
                ref={searchTermRef}
                type="text"
                placeholder="Search by Order ID, Ticket #, Name or Email"
                className="w-full input-bordered input"
              />
            </div>
            <div>
              <button onClick={() => setShowScanner(true)}>
                <FaQrcode className={"text-4xl"} />
              </button>
            </div>
            {showScanner && (
              <div className={"flex items-center gap-x-2 col-span-5"}>
                <input
                  type={"checkbox"}
                  className={"checkbox"}
                  defaultChecked={
                    localStorage.getItem("checkInFullOrder") === "true"
                  }
                  onChange={(e) => {
                    localStorage.setItem(
                      "checkInFullOrder",
                      e.target.checked + "",
                    );
                  }}
                />
                <div className={"text-xs "}>
                  Enable Order Check-In. When checked, this checks in all
                  tickets in the order when scanning a single ticket from that
                  order.
                </div>
              </div>
            )}
          </div>
          {showScanner && (
            <div>
              <button
                onClick={() => setShowScanner(false)}
                className={"py-5 max-w-full w-full bg-gray-200"}
              >
                Stop Scanner
              </button>
              <video width="100%" height="100%" ref={scannerRef}></video>
            </div>
          )}

          {tickets && tickets.length !== 0 && (
            <div className="grid grid-cols-1 gap-6 p-4">
              {tickets.filter(searchFilter).map((t) => (
                <div
                  key={t.id}
                  className={"grid grid-cols-2 gap-1 justify-between p-2"}
                >
                  <div>
                    <span className={"font-bold"}>
                      {getCustomerName(t.order.customer)}
                    </span>{" "}
                    <br />
                    <span className={"text-sm text-gray-400"}>
                      {t.order.email}
                    </span>
                  </div>
                  <div className={"text-right"}>
                    {t.status !== TicketStatus.CHECKED.toString() ? (
                      <div className={"flex flex-col gap-y-2 items-end"}>
                        <button
                          className="w-28 btn btn-xs btn-primary"
                          onClick={(e) => checkInByTicketId(t.id)}
                        >
                          Check In
                        </button>
                        <button
                          className="w-28 btn btn-xs"
                          onClick={(e) =>
                            checkInByTicketId(t.id, { check_in_order: true })
                          }
                        >
                          Check In Order
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={(e) => undoCheckInByTicketId(t.id)}
                        className="w-28 btn btn-xs bg-green-600 text-white"
                      >
                        Checked In
                      </button>
                    )}
                  </div>
                  <div
                    className={
                      "col-span-2 text-sm text-gray-400 flex justify-between gap-4"
                    }
                  >
                    <div className={"flex justify-between gap-4 text-sm"}>
                      <div>
                        Order: {t.order.display_id}{" "}
                        {t.order.draft_order_id && <span>(Free)</span>}
                      </div>
                      <div>Ticket: {t.id.slice(-4)}</div>
                      {t.seatAllocation && (
                        <div>Seat: {t.seatAllocation.seatNumber}</div>
                      )}
                      {t.groupInfo && <div>{t.groupInfo}</div>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <div
        className={`modal ${variant || scanAllVariants ? "" : "modal-open"}`}
      >
        <div className="modal-box w-full h-fit">
          <h3 className="font-bold text-lg text-center uppercase">
            Select a Show
          </h3>
          <p className="text-sm text-gray-600 text-center mb-2">
            {product.title}
          </p>
          <div className={"flex flex-col gap-y-4"}>
            {_.sortBy(
              product.variants.filter((v) =>
                isUtcShowtimeInFuture(v.startsAtUtc),
              ),
              (v) => v.startsAtUtc,
            ).map((v) => (
              <div key={v.id}>
                <button
                  className="font-bold text-blue-600"
                  onClick={(e: any) => {
                    e.preventDefault();
                    loadVariant(v.id);
                  }}
                >
                  {getVariantShowtimeOnly(v)}
                </button>
                {v.title && (
                  <p className="text-xs text-gray-600 line-clamp-2">
                    {v.title}
                  </p>
                )}
              </div>
            ))}
            {product.variants.length > 1 && (
              <div key={"scan-all"}>
                <button
                  className="font-bold text-blue-600"
                  onClick={(e: any) => {
                    e.preventDefault();
                    setScanAllVariants(true);
                  }}
                >
                  Scan All
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
