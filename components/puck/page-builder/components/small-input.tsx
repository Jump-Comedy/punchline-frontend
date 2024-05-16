import React from "react";

export default function SmallInput({
  value,
  name,
  onChange,
}: {
  value: string;
  name: string;
  onChange: (value: string) => void;
}) {
  return (
    <input
      type={"text"}
      className={"w-14 border b-1 text-center text-xs"}
      defaultValue={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
