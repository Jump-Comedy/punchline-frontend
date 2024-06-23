import { VariantParticipant } from "../models/models";
import Image from "next/image";
import React from "react";
import Link from "next/link";
import { ParticipantSocial } from "./participant-social";

type ParticipantsProps = {
  variantParticipants: VariantParticipant[] | undefined;
};
export function Participants({ variantParticipants }: ParticipantsProps) {
  return (
    <>
      {variantParticipants &&
        variantParticipants.map(({ role, participant: p }) => (
          <div key={p.id} className="p-2 w-full">
            <div className="h-full flex items-center border-gray-200 border p-4 rounded-lg">
              <Link href={`/${p.slug}`}>
                <Image
                  alt="team"
                  height={200}
                  width={200}
                  className="w-24 h-24 bg-gray-100 object-cover object-center flex-shrink-0 rounded-full mr-4"
                  src={
                    p.picture
                      ? p.picture
                      : "https://external-preview.redd.it/fBai3DKZrSGf3YRd89f9pUHJua_lyGNS3LF0I-joA8Y.jpg?auto=webp&s=a2792118a8b080350240abc745d3ca6e53f18ca1"
                  }
                />
              </Link>
              <div className="flex-grow">
                <Link href={`/x/${p.slug}`}>
                  <h2 className="text-gray-900 title-font font-medium">
                    {p.name}
                  </h2>
                </Link>{" "}
                {role === "headliner" && (
                  <span className={"badge badge-secondary"}>Headliner</span>
                )}
                <ParticipantSocial participant={p} />
              </div>
            </div>
          </div>
        ))}
    </>
  );
}
