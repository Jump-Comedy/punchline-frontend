"use client";
import { useGetReviewsByUserQuery } from "../../../../store/apiSlice";
import { PageName } from "../../../../components/page-name";
import ReviewList from "../../../../components/review-list";

export default function Page() {
  const { data: reviews } = useGetReviewsByUserQuery();
  return (
    <>
      <PageName title={"Reviews"} />
      <p className={"mb-6"}>
        This page shows reviews left on shows you either organized or performed
        in. Only you can see these, nobody else. These are sorted by most
        recently submitted.
      </p>
      {reviews && (
        <ReviewList
          showThumbnail={true}
          showDetailShowInfo={true}
          reviews={reviews.items}
        />
      )}
    </>
  );
}
