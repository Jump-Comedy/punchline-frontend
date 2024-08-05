"use client";
import AdminEventList from "@components/admin-event-list";
import { EventListFilterTypes } from "@models/models";
import { useDocumentTitle } from "usehooks-ts";

export default function Page() {
  useDocumentTitle("Favorite Events");
  return <AdminEventList filterType={EventListFilterTypes.SHOW_FAVORITES} />;
}
