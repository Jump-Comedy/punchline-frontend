"use client";
import { PageName } from "../../../../components/page-name";
import ReviewBreakdown from "../../../../components/review-breakdown";

export default function Page() {
  return (
    <>
      <PageName title={"Reviews"} />
      <div className={" mb-4"}>
        This page shows reviews left on shows you either organized or performed
        in. Only you can see these, nobody else. These are sorted by most
        recently submitted.
      </div>
      <ReviewBreakdown />
    </>
  );
}
