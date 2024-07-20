import { FaArrowAltCircleDown, FaArrowAltCircleUp } from "react-icons/fa";
import * as React from "react";

export default function ShowMoreLess({
  onChange,
  is_more,
}: {
  is_more: boolean;
  onChange: () => void;
}) {
  return (
    <>
      <div className={"flex w-full text-center justify-center"}>
        <button
          type={"button"}
          className={"text-gray-500 p-2 text-sm flex items-center gap-x-2"}
          onClick={() => {
            alert("in show more less componnet");
            onChange();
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
