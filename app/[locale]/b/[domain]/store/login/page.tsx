"use client";
import ActionCard, { BrandColor } from "@components/action-card";
import React from "react";
import Link from "next/link";

export default function Login() {
  return (
    <>
      <div className={"bg-yellow-600 p-8 font-bold"}>
        Our authentication provider is experiencing issues
        <Link
          className={"link"}
          href={"https://status.auth0.com/incidents/6cv20z0sj11k"}
        >
          (live updates here)
        </Link>{" "}
        in US East Cloud Environments which is affecting Canadian customer
        accounts. They expect to resolve this in the next 30 minutes.
      </div>
      <div className={"p-4 m-auto max-w-2xl flex gap-x-6"}>
        <ActionCard
          headline={"Customer"}
          headlineColor={BrandColor.RED}
          subtitle={"You buy tickets to comedy shows."}
          actionLink={`${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}/mct/login/customer?returnTo=${window.location.href}`}
          actionText={"Login"}
        />

        <ActionCard
          headline={"Admin"}
          headlineColor={BrandColor.BLACK}
          subtitle={"You create and manage shows."}
          actionLink={`${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}/mct/login/admin?returnTo=${process.env.NEXT_PUBLIC_ADS_SERVICE_BASE_URL}/store/set-user-info`}
          actionText={"Login"}
        />
      </div>
    </>
  );
}
