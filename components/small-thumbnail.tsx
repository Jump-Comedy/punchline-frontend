import Image from "next/image";
import * as React from "react";

export default function SmallThumbnail({
  title,
  url,
}: {
  title: string;
  url: string;
}) {
  return (
    <div className="flex items-center space-x-3">
      <div className="avatar">
        <div className="mask mask-squircle w-14 h-14">
          {url && <Image src={url} alt={title} width={100} height={100} />}
        </div>
      </div>
    </div>
  );
}
