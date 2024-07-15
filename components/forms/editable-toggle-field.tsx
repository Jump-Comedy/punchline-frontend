import * as React from "react";

type EditableToggleFieldProps = {
  defaultChecked: boolean;
  onValue: any;
  offValue: any;
  onSave: (value: any) => Promise<void>;
  onText?: string | React.ReactNode;
  offText?: string | React.ReactNode;
};
export default function EditableToggleField({
  defaultChecked,
  onSave,
  onValue,
  offValue,
  onText,
  offText,
}: EditableToggleFieldProps) {
  return (
    <div className={"flex flex-row gap-x-2 items-center"}>
      <input
        type={"checkbox"}
        className={"toggle toggle-success"}
        defaultChecked={defaultChecked}
        onChange={async (e) => {
          await onSave(e.target.checked ? onValue : offValue);
        }}
      />
      <div className={"text-xs text-gray-500"}>
        {defaultChecked ? (onText ? onText : "") : offText ? offText : ""}
      </div>
    </div>
  );
}
