import StoreLayout from "../components/layout/store-layout";
import React, {ReactElement} from "react";
import {NextPageWithLayout} from "./_app";
import Head from "next/head";
import {Venue} from "../models/models";
import {get} from "./[slug]";

const Page: NextPageWithLayout<{venuesByCity: [string, Venue[][]]}> = ({venuesByCity}) => {

    return <>
        <Head>
            <title>Clubs - My Comedy Tickets</title>
            <meta property="og:image" content="https://i.imgur.com/VuRvaoH.png"/>
            <meta name="description" content="Clubs hosting their shows on My Comedy Tickets"/>
        </Head>
        {venuesByCity.map((vbc) => (
            <div key={vbc[0] as string}>
                <h2 className={"text-2xl border-b-2 pb-2 mb-4 mt-8 uppercase font-extrabold"}>{vbc[0] as string}</h2>
                <div className={"grid grid-cols-2 md:grid-cols-4 gap-4"}>
                    {(vbc[1] as Venue[]).map( (venue: Venue) => (
                        <div key={venue.id} className="card card-compact w-full bg-base-100 shadow-xl">
                            <figure><img src={venue.thumbnail} alt={venue.name} /></figure>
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

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return <StoreLayout><div className="bg-white">
        <div className="max-w-2xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:max-w-7xl lg:px-8">{page}</div></div></StoreLayout>
}

export async function getStaticProps() {
    return {
        props: { venuesByCity: await get(`/seo/venues`) },
    }
}