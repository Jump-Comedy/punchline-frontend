import Link from "next/link";
import React from "react";

export default function BreadcrumbsLink({
  href,
  text,
}: {
  href: string;
  text: string;
}) {
  return (
    <li>
      <Link className={"font-bold"} href={href}>
        {text}
      </Link>
    </li>
  );
}
