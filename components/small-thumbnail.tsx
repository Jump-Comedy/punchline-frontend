import Image from "next/image";
import * as React from "react";
import { FaImage } from "react-icons/fa";

export default function SmallThumbnail({
  title,
  url,
  showPlaceholder,
}: {
  title: string;
  url: string;
  showPlaceholder?: boolean;
}) {
  return (
    <div>
      {url && (
        <div className="flex items-center space-x-3">
          <div className="avatar">
            <div className="rounded w-14 h-14">
              <Image src={url} alt={title} width={100} height={100} />
            </div>
          </div>
        </div>
      )}
      {!url && showPlaceholder && <FaImage className={"w-14 h-14"} />}
    </div>
  );
}
