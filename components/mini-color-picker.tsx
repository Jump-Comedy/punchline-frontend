import React, { useState } from "react";
import ColorPicker from "@components/forms/color-picker";

export default function MiniColorPicker({
  value,
  onChange,
  label,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const [changing, setChanging] = useState(false);
  const [currentColor, setCurrentColor] = useState(value);
  return (
    <div className={"flex flex-col"}>
      <div>
        <div className={"text-xs"}>{label}</div>
        <button onClick={() => setChanging(true)}>
          <div
            style={{ backgroundColor: currentColor }}
            className={"border b-gray-100 min-h-4 rounded min-w-16 flex"}
          ></div>
        </button>
      </div>
      {changing && (
        <div>
          <ColorPicker
            value={value}
            onChange={(color) => {
              setCurrentColor(color);
              setChanging(false);
              onChange(color);
            }}
          />
        </div>
      )}
    </div>
  );
}
