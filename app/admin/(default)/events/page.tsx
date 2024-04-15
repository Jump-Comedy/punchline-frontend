"use client";
import AdminEventList from "../../../../components/admin-event-list";
import { EventListFilterTypes } from "../../../../models/models";

export default function Page() {
  return <AdminEventList filterType={EventListFilterTypes.SHOW_ALL} />;
}
