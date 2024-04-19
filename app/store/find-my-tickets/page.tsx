import { PageNameNew } from "@components/page-name-new";
import { Metadata } from "next";
import FindMyTickets from "@components/find-my-tickets";

export default async function Page() {
  return (
    <>
      <PageNameNew title={"Find My Tickets"} />
      <FindMyTickets />
    </>
  );
}

export async function generateMetadata({ params }: any): Promise<Metadata> {
  return {
    title: "Find My Tickets",
    description: "Can't find your ticets? Search for them using your email.",
  };
}
