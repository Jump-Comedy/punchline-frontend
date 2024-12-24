"use client";
import AdminEventList from "@components/admin-event-list";
import { EventListFilterTypes } from "@models/models";
import { useDocumentTitle } from "usehooks-ts";
import usePaymentDestination from "@hooks/tipalti-payment-destination";

export default function Page() {
  useDocumentTitle("Upcoming Events");
  usePaymentDestination();
  return <AdminEventList filterType={EventListFilterTypes.SHOW_UPCOMING} />;
}
