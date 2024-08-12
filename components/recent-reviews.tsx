import useLatestReviews from "@hooks/latest-reviews";
import CustomerReview from "@components/customer-review";
import Link from "next/link";
import CardText from "@components/card-text";

export default function RecentReviews() {
  const { reviews } = useLatestReviews({ count: 3, with_notes: true });
  if (!reviews) return <div></div>;
  return (
    <>
      {reviews.length !== 0 ? (
        <CardText title={"Recent Reviews"}>
          <div className={"flex flex-col gap-4"}>
            <div className={"flex gap-x-2  items-center"}>
              <Link className={"text-xs link"} href={"/admin/reviews"}>
                See More
              </Link>
            </div>
            {reviews.map((r) => (
              <CustomerReview
                key={r.id}
                customer={r.customer}
                showInCard={true}
                review={r}
              />
            ))}
          </div>
        </CardText>
      ) : (
        <div></div>
      )}
    </>
  );
}
