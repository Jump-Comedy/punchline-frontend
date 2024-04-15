import Link from "next/link";
import React from "react";
import { ContentBlock } from "../../models/models";

export default function NoImageLink({
  contentBlock,
}: {
  contentBlock: ContentBlock;
}) {
  return (
    <Link
      className={
        "btn w-full text-white text-center  bg-gray-800 border-0 font-bold text-md"
      }
      href={contentBlock.url}
    >
      {contentBlock.title}
    </Link>
  );
}
