import FindPass from "@components/find-pass";
import { Metadata } from "next";

export default function Page() {
  return (
    <div className={"max-w-lg"}>
      <FindPass />
    </div>
  );
}

export const metadata: Metadata = {
  title: "Find My Pass",
  description:
    "Can't find the link to the pass your purchased? Enter your info below to have it emailed to you.",
};
