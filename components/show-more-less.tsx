import { FaArrowAltCircleDown, FaArrowAltCircleUp } from "react-icons/fa";
import * as React from "react";
import { useEffect, useState } from "react";

export default function ShowMoreLess({
  onClick,
  is_more,
}: {
  is_more: boolean;
  onClick: () => void;
}) {
  return (
    <>
      <div className={"flex w-full text-center justify-center"}>
        <button
          type={"button"}
          className={"text-gray-500 p-2 text-sm flex items-center gap-x-2"}
          onClick={(e) => {
            onClick();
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
    </>
  );
}
