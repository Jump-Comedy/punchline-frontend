"use client";
import useAccountVenues from "@hooks/account-venues";
import CardImage from "@components/card-image";
import { isMobile } from "react-device-detect";
import Image from "next/image";
import React from "react";
import { PageNameNew } from "@components/page-name-new";
import Link from "next/link";

export default function Page() {
  const { venues } = useAccountVenues();

  if (!venues) return;
  return (
    <>
      <PageNameNew title={"Venue Manager"} />
      <div className={"flex flex-wrap"}>
        {venues.map((v) => (
          <CardImage
            key={v.id}
            actions={
              <div>
                <Link
                  className={"btn btn-primary btn-sm"}
                  href={`/admin/venue-manager/${v.id}/ticket-stats`}
                >
                  Ticket Stats
                </Link>
              </div>
            }
            image={
              <Image
                alt={"Logo"}
                src={v.thumbnail}
                width={0}
                height={0}
                sizes="100vw"
                style={{
                  maxHeight: isMobile ? "75px" : "125px",
                  width: "auto",
                  height: "auto",
                }} // optional
              />
            }
            title={v.name}
          >
            {v.name}
          </CardImage>
        ))}
      </div>
      {venues.length === 0 && (
        <div>You do not have access to manage any venues.</div>
      )}
    </>
  );
}
