"use client";
import { useStoreUser } from "../hooks/store-user";
import {
  useFollowVenueMutation,
  useUnfollowVenueMutation,
} from "../store/apiSlice";
import { useAppDispatch } from "../store/store";
import { setCustomer } from "../store/user-slice";
import { addError } from "../store/messages-slice";
import Link from "next/link";
import * as React from "react";
import { Customer, Venue } from "../models/models";

type FollowVenueButtonProps = {
  venue: Venue;
};
const isFollowingVenue = (customer: Customer, venueId: string) => {
  if (!customer) return false;
  return (
    customer.venueFollows.find((vf) => vf.venue.id === venueId) !== undefined
  );
};

export function FollowVenueButton({ venue }: FollowVenueButtonProps) {
  const { customer } = useStoreUser();

  const [followVenue] = useFollowVenueMutation();
  const [unfollowVenue] = useUnfollowVenueMutation();
  const dispatch = useAppDispatch();

  const follow = async (venueId: string) => {
    try {
      const customer = await followVenue(venueId).unwrap();
      await dispatch(setCustomer(customer));
    } catch (e: any) {
      dispatch(addError(e.data.error));
    }
  };

  const unfollow = async (venueId: string) => {
    try {
      const customer = await unfollowVenue(venueId).unwrap();
      await dispatch(setCustomer(customer));
    } catch (e: any) {
      dispatch(addError(e.data.error));
    }
  };

  return (
    <div>
      {customer && isFollowingVenue(customer, venue.id) ? (
        <button
          className={"btn btn-accent btn-md"}
          onClick={(e) => unfollow(venue.id)}
        >
          Following {venue.name}
        </button>
      ) : customer ? (
        <button
          className={"btn btn-accent btn-md"}
          onClick={(e) => follow(venue.id)}
        >
          Notify Me for New Shows
        </button>
      ) : (
        <Link
          href={`${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}/mct/login/customer?returnTo=/${venue.slug}`}
          className={"btn btn-accent btn-md"}
        >
          Notify Me for New Shows
        </Link>
      )}
    </div>
  );
}
