import Link from "next/link";
import * as React from "react";

export default function EmptyCartMessage() {
  return (
    <div className="max-w-2xl mx-auto pt-16 pb-24 px-4 sm:px-6 lg:max-w-7xl lg:px-8">
      The cart is empty.{" "}
      <Link className={"link"} href={"/store/events/list"}>
        Check out other shows
      </Link>
      .
    </div>
  );
}
