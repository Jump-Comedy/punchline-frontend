import * as React from "react";
import Link from "next/link";

export default function TableLink({ children, ...props }: any) {
  return (
    <Link className={"text-indigo-600 hover:text-indigo-900"} {...props}>
      {children}
    </Link>
  );
}
