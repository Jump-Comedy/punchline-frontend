import React from "react";
import Head from "next/head";
import { Venue } from "../../../models/models";
import { get } from "../../../utils/fetch";
import { Metadata } from "next";
import { PageName } from "../../../components/page-name";
import Image from "next/image";

export default async function Page() {
  const venues: Venue[] = await getData();

  return (
    <>
      <Head>
        <title>Clubs - Jump Comedy</title>
        <meta property="og:image" content="https://i.imgur.com/VuRvaoH.png" />
        <meta
          name="description"
          content="Clubs hosting their shows on Jump Comedy"
        />
      </Head>
      <PageName title={"Clubs"} />
      <div className={"grid grid-cols-2 md:grid-cols-4 gap-4"}>
        {venues.map((venue) => (
          <div
            key={venue.id}
            className="card card-compact w-full bg-base-100 shadow-xl"
          >
            <figure>
              <Image
                width={500}
                height={500}
                src={venue.thumbnail}
                alt={venue.name}
              />
            </figure>
            <div className="card-body">
              <h2 className="card-title">{venue.name}</h2>
              <div className="card-actions justify-end">
                <a className="btn btn-primary" href={`/${venue.slug}`}>
                  View Shows
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

async function getData(): Promise<Venue[]> {
  return await get(`/store/venues/visible`);
}

export const metadata: Metadata = {
  title: "Clubs | Jump Comedy",
  description: "Comedy Clubs",
};
