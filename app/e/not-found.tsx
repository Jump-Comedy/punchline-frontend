import SearchBox from "@components/search-box";
import React from "react";

export default function NotFound() {
  return (
    <div className={"flex flex-col gap-y-4"}>
      <div className={"text-xl font-bold text-center "}>
        We could not find that page. Try searching for the event you are looking
        for:
      </div>
      <div>
        <SearchBox indexes={["products"]} />
      </div>
    </div>
  );
}
