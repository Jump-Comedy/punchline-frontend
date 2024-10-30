"use client";
import { PageNameNew } from "@components/page-name-new";
import { useGetMailingListSummariesQuery } from "@store/adsSlice";

export default function Page({ params }: any) {
  const { data: summaries } = useGetMailingListSummariesQuery(params.listId);
  if (!summaries) return <div>Loading...</div>;
  return (
    <>
      <PageNameNew title={"Email Summaries"} />
      {JSON.stringify(summaries, null, 2)}
    </>
  );
}
