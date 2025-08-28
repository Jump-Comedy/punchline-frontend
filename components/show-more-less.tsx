import { FaArrowAltCircleDown, FaArrowAltCircleUp } from "react-icons/fa";
import * as React from "react";

export default function ShowMoreLess({
  is_more,
  onChange,
}: {
  is_more: boolean;
  onChange: () => void;
}) {
  return (
    <div className={"flex w-full"}>
      <button
        className={
          "text-gray-500 grow p-2 text-sm flex justify-center w-full items-center gap-x-2 cursor-pointer"
        }
        onClick={(e) => {
          onChange();
          e.preventDefault();
          e.stopPropagation();
          return false;
        }}
      >
        <div>{is_more ? "Show Less" : "Show More"}</div>
        <div>
          {is_more ? (
            <FaArrowAltCircleUp className={"text-gray-500"} />
          ) : (
            <FaArrowAltCircleDown className={"text-gray-500"} />
          )}
        </div>
      </button>
    </div>
  );
}
