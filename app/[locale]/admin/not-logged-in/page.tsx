import * as React from "react";
import ActionCard, { BrandColor } from "@components/action-card";
import { Metadata } from "next";

export default function Page() {
  return (
    <div className={"p-4 m-auto max-w-md"}>
      <ActionCard
        headline={"Not Logged In"}
        headlineColor={BrandColor.BLACK}
        subtitle={"You must be logged in to view the admin section."}
        actionLink={`${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}/mct/login/admin?returnTo=${process.env.NEXT_PUBLIC_ADS_SERVICE_BASE_URL}/store/set-user-info`}
        actionText={"Login to Admin Section"}
      />
    </div>
  );
}

export async function generateMetadata({ params }: any): Promise<Metadata> {
  return {
    title: "Not Logged In",
  };
}
