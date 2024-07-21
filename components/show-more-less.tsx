import { FaArrowAltCircleDown, FaArrowAltCircleUp } from "react-icons/fa";
import * as React from "react";

export default function ShowMoreLess({ is_more }: { is_more: boolean }) {
  return (
    <div
      className={
        "text-gray-500 p-2 text-sm flex text-center justify-center bg-red-300 w-full items-center gap-x-2"
      }
    >
      <div>{is_more ? "Show Less" : "Show More"}</div>
      <div>
        {is_more ? (
          <FaArrowAltCircleUp className={"text-gray-500"} />
        ) : (
          <FaArrowAltCircleDown className={"text-gray-500"} />
        )}
      </div>
    </div>
  );
}
