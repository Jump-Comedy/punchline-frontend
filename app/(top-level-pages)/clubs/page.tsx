import React from "react";
import Head from "next/head";
import {Venue} from "../../../models/models";
import {get} from "../../../utils/fetch";
import {Metadata} from "next";
import {PageName} from "../../../components/page-name";
import Image from "next/image";

export default async function Page() {

    const venuesByCity: [string, Venue[][]] = await getData()

    return <>
        <Head>
            <title>Clubs - My Comedy Tickets</title>
            <meta property="og:image" content="https://i.imgur.com/VuRvaoH.png"/>
            <meta name="description" content="Clubs hosting their shows on My Comedy Tickets"/>
        </Head>
        <PageName title={"Clubs"}/>
        {venuesByCity.map((vbc) => (
            <div key={vbc[0] as string}>
                <h2 className={"text-2xl border-b-2 pb-2 mb-4 mt-8 uppercase font-extrabold"}>{vbc[0] as string}</h2>
                <div className={"grid grid-cols-2 md:grid-cols-4 gap-4"}>
                    {(vbc[1] as Venue[]).map( (venue: Venue) => (
                        <div key={venue.id} className="card card-compact w-full bg-base-100 shadow-xl">
                            <figure><Image width={500} height={500} src={venue.thumbnail} alt={venue.name} /></figure>
                            <div className="card-body">
                                <h2 className="card-title">{venue.name}</h2>
                                <div className="card-actions justify-end">
                                    <a className="btn btn-primary" href={`/${venue.slug}`}>View Shows</a>
                                </div>
                            </div>
                        </div>
                    ))}

                </div>
            </div>
        ))}
    </>
}

async function getData() {
    return await get(`/seo/venues`)
}

export const metadata: Metadata = {
    title: 'Clubs | My Comedy Tickets',
    description: 'Comedy Clubs'
};