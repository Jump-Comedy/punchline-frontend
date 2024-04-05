import Image from "next/image";
import React from "react";

export default function MetaAdCreative({ adCreative }: { adCreative: any }) {
  return (
    <div>
      <div>
        <Image
          src={adCreative.thumbnail_url}
          alt={"Thumbnail"}
          width={65}
          height={65}
        />
      </div>
      <div className={"text-xs"}>
        {adCreative.id} {adCreative.object_story_spec.link_data?.link}
      </div>
      <div>{adCreative.object_story_spec.link_data?.message}</div>
    </div>
  );
}
