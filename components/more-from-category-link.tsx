import { ProductCategory } from "@models/models";
import Link from "next/link";
import React from "react";

export default function MoreFromCategoryLink({
  categories,
}: {
  categories: ProductCategory[];
}) {
  console.log(categories);
  if (!categories || !categories.length) return <></>;
  return (
    <div className={"my-4"}>
      <Link
        className={"btn btn-accent w-full"}
        href={`/${categories[0].handle}`}
      >
        See more events from this creator
      </Link>
    </div>
  );
}
