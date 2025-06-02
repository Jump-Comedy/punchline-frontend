import ListSharedBorder from "@components/list-shared-border";

export default async function Page() {
  const features = await getData();
  return (
    <>
      <PageName title={"About Us"} />

      <div className="text-base leading-7 text-gray-700 lg:max-w-2xl">
        <p className={"mb-4"}>
          Made by comedians for comedians. Get in touch at
          info@mycomedytickets.com. Main features of the site are listed below,
          and we are always adding more depending on what comedians and
          promoters want.
        </p>
        <div className={"flex gap-x-4"}>
          <Link
            className={"my-4 btn btn-primary"}
            href={`${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}/mct/signup/admin?returnTo=${process.env.NEXT_PUBLIC_ADS_SERVICE_BASE_URL}/store/set-user-info`}
          >
            Sign Up (takes 30 seconds)
          </Link>
          <Link
            className={"my-4 btn btn-primary"}
            href={`https://docs.jumpcomedy.com/service-fees/`}
          >
            Service Fees Info
          </Link>
        </div>
      </div>
      <ListSharedBorder items={features} />
    </>
  );
}

import features from "../../../../../../data/features";
import { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { PageName } from "@components/page-name";
const getData = async (): Promise<{ title: string; description: string }[]> => {
  return features;
};

export const metadata: Metadata = {
  title: "Features | Jump Comedy",
  description: "Features for comics, organizers, promoters and club owners.",
};
