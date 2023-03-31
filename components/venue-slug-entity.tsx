import * as React from "react";
import {Customer, Product, Venue as VenueObject} from "../models/models";
import {EventList} from "./event-list";
import {useStoreUser} from "../hooks/store-user";
import {useFollowVenueMutation, useUnfollowVenueMutation} from "../store/apiSlice";
import {addError} from "../store/messages-slice";
import {useAppDispatch} from "../store/store";
import {setCustomer} from "../store/user-slice";
import Link from "next/link";
import {Venue} from "./venue";

type VenueSlugEntityProps = {
    venue: VenueObject
    products: Product[]
}

const isFollowingVenue = (customer: Customer, venueId: string) => {
    if (!customer) return false
    return customer.venueFollows.find(vf => vf.venue.id === venueId) !== undefined
}

export default function VenueSlugEntity({venue, products}: VenueSlugEntityProps) {
    const {customer} = useStoreUser()

    const [followVenue] = useFollowVenueMutation()
    const [unfollowVenue] = useUnfollowVenueMutation()
    const dispatch = useAppDispatch()

    const follow = async (venueId: string) => {
        try {
            const customer = await followVenue(venueId).unwrap()
            await dispatch(setCustomer(customer))
        } catch (e: any) {
            dispatch(addError(e.data.error))
        }
    }

    const unfollow = async (venueId: string) => {
        try {
            const customer = await unfollowVenue(venueId).unwrap()
            await dispatch(setCustomer(customer))
        } catch (e: any) {
            dispatch(addError(e.data.error))
        }
    }

    return <>
        <div className="grid grid-cols-3 gap-4">
            <h1 className="text-5xl font-bold mb-10">{venue.name}</h1>
            <div>
                    {customer && isFollowingVenue(customer, venue.id) ? <button  className={"btn btn-accent mb-10 btn-lg"} onClick={e => unfollow(venue.id)}>Unfollow</button> :
                        customer ? <button className={"btn btn-accent mb-10 btn-lg"} onClick={e => follow(venue.id)}>Follow</button> : <Link href={`${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}/mct/login/customer`} className={"btn btn-accent mb-10 btn-lg"}>Login to Follow</Link>}
             </div>
            <div>
                <Venue venue={venue}/>
            </div>
            <div className={"col-span-3"}>
                <EventList products={products}/>
            </div>
        </div>

    </>
}