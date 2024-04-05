import Image from "next/image";
import Link from "next/link";
import React from "react";
import { ContentBlock } from "../../models/models";

export default function BannerLink({
  contentBlock,
}: {
  contentBlock: ContentBlock;
}) {
  return (
    <div className="card bg-base-300 shadow-xl image-full items-end rounded-xl w-full">
      <Link href={contentBlock.url}>
        {contentBlock.thumbnail && (
          <figure>
            <Image
              className={"w-48"}
              src={contentBlock.thumbnail}
              alt={"Thumb"}
              width={300}
              height={300}
            />
          </figure>
        )}
        <div className="p-4 bg-gray-800 opacity-80 ">
          <p className={"opacity-100 text-white text-center text-md font-bold"}>
            {contentBlock.title}
          </p>
        </div>
      </Link>
    </div>
  );
}
