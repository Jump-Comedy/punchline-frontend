import * as React from "react";
import { Tip } from "../models/models";

type SingleTipProps = {
  tip: Tip;
};
const getName = (t: Tip) => {
  return t.name ? t.name : "Anonymous";
};
const getMessage = (t: Tip) => {
  return `${getName(t)} bought ${t.unitCount} ${t.unitCount === 1 ? "drink" : "drinks"} ${t.note ? ` and said ${t.note}` : ""}`;
};
export function SingleTip({ tip }: SingleTipProps) {
  return (
    <div className="rounded w-full border text-primary-content mb-2">
      <div className="p-1">
        <p className={"text-gray-500"}>{getMessage(tip)}</p>
      </div>
    </div>
  );
}
