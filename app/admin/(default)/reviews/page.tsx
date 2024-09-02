"use client";
import { PageName } from "@components/page-name";
import ReviewBreakdown from "@components/review-breakdown";
import { useDocumentTitle } from "usehooks-ts";

export default function Page() {
  useDocumentTitle("Reviews");
  return (
    <>
      <PageName title={"Reviews"} />
      <div className={" mb-4"}>
        Reviews are sorted by most recently submitted. These reviews are not
        publicly visible, but you can choose to feature a review on one of your
        shows by clicking the &quot;Feature&quot; button.
      </div>
      <ReviewBreakdown />
    </>
  );
}
