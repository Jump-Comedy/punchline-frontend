import React from "react";

type EditableProps = {
  display: string | React.ReactNode;
  emptyDisplay?: string;
  children: any;
  editing: boolean;
  setEditing: (editing: boolean) => void;
  isButton?: boolean;
  onSave?: () => void;
};
export default function Editable({
  isButton,
  display,
  emptyDisplay,
  children,
  editing,
  setEditing,
  onSave,
}: EditableProps) {
  return (
    <div className={"flex flex-col md:flex-row gap-x-2 items-center"}>
      {!editing && (
        <div className={"flex gap-x-2"}>
          <div>
            {display}
            {!display && emptyDisplay && <div>{emptyDisplay}</div>}
          </div>
          <button
            className={"link text-sm"}
            onClick={() => {
              setEditing(true);
            }}
          >
            Edit
          </button>
        </div>
      )}
      {editing && (
        <div className={"flex flex-col md:flex-row gap-2"}>
          <div>{children}</div>
          <div className={"flex flex-row gap-2 items-center justify-center"}>
            <button
              type={"button"}
              onClick={() => setEditing(false)}
              className={"btn btn-xs"}
            >
              Cancel
            </button>
            <button
              onClick={isButton && onSave ? onSave : undefined}
              type={isButton ? "button" : "submit"}
              className={"btn btn-xs btn-accent"}
            >
              Save
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
