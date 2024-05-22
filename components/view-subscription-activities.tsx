import { useLazyGetSubscriptionActivitiesQuery } from "../store/apiSlice";
import * as React from "react";
import { useEffect, useState } from "react";
import { Subscriber, SubscriptionActivity } from "../models/models";
import { getVariantShowtimeOnly } from "./variant-info";
import { useLazyGetSubscriberQuery } from "@store/adsSlice";

type ViewSubscriptionActivities = {
  subscriberId: string;
};
export default function ViewSubscriptionActivities({
  subscriberId,
}: ViewSubscriptionActivities) {
  const [getSubscriptionActivities] = useLazyGetSubscriptionActivitiesQuery();
  const [getSubscriber] = useLazyGetSubscriberQuery();
  const [subscriber, setSubscriber] = useState<Subscriber>();
  const [activities, setActivities] = useState<SubscriptionActivity[]>();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    getSubscriptionActivities(subscriberId).then((r) => setActivities(r.data));
    getSubscriber(subscriberId).then((r) => setSubscriber(r.data));
  }, [open, getSubscriptionActivities, getSubscriber, subscriberId]);

  return (
    <div>
      <button className={"link"} onClick={() => setOpen(true)}>
        View Activities
      </button>
      {subscriber && activities && open && (
        <dialog className={`modal ${open ? "modal-open" : ""}`}>
          <div className="modal-box w-full">
            <h3 className="font-bold text-lg">{subscriber.name} Activities</h3>
            <div className="flex flex-col gap-4">
              {activities.length ? (
                <table className={"table"}>
                  <thead>
                    <tr>
                      <th>Show</th>
                      <th>Comic</th>
                      <th>Venue</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activities.map((a) => (
                      <tr key={a.id}>
                        <td>
                          <div className={"flex flex-col"}>
                            <div>{a.product?.title}</div>
                            <div className={"text text-xs text-gray-500"}>
                              {a.variant && getVariantShowtimeOnly(a.variant)}
                            </div>
                          </div>
                        </td>
                        <td>{a.participant?.name}</td>
                        <td>{a.venue?.name}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className={"mt-2"}>No activities found.</div>
              )}
              <div className={"flex place-content-end"}>
                <button className={"btn"} onClick={() => setOpen(false)}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </dialog>
      )}
    </div>
  );
}
