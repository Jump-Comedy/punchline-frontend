import * as React from "react";
import Head from "next/head";
import Link from "next/link";
import { SingleTip } from "../../../../components/single-tip";
import { ParticipantSocial } from "../../../../components/participant-social";
import { isParticipantUser } from "../../../../guards/isParticipantUser";
import { get } from "../../../../utils/fetch";

export default async function Page({ params }: any) {
  const participantUser = await getData(params.slug);
  if (!participantUser || !participantUser.user) {
    return <>404</>;
  }

  return (
    <>
      <Head>
        <title>{participantUser.name}&#39;s Supporters</title>
      </Head>
      <div className={"flex flex-col"}>
        <div className={"grow"}>
          <h1 className="text-5xl font-bold">{participantUser.name}</h1>
          <ParticipantSocial participant={participantUser} />
        </div>
        <div className={"grow"}>
          {participantUser.user.tips.length === 0 && (
            <div>
              Nobody has supported {participantUser.name} yet.{" "}
              <Link
                className={"btn btn-link"}
                href={`/${participantUser.slug}`}
              >
                Be the first!
              </Link>
            </div>
          )}
          {participantUser.user.tips.length !== 0 && (
            <div className="grow stats shadow mb-10">
              <div className="stat">
                <div className="stat-title">Total Supporters</div>
                <div className="stat-value">
                  {participantUser.user.tips.length}
                </div>
              </div>
            </div>
          )}
        </div>
        <div className={"grow"}>
          {participantUser.user.tips.map((t, i) => (
            <SingleTip key={i} tip={t} />
          ))}
        </div>
      </div>
    </>
  );
}

async function getData(slug: string) {
  const slugEntity = await get(`/store/slugs/${slug}`);
  if (isParticipantUser(slugEntity)) {
    return slugEntity;
  } else {
    return undefined;
  }
}
