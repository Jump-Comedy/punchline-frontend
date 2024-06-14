import React from "react";

type EditableProps = {
  clickToEdit?: boolean;
  display: string | React.ReactNode;
  emptyDisplay?: string;
  children: any;
  editing: boolean;
  setEditing: (editing: boolean) => void;
  isButton?: boolean;
  onSave?: () => void;
  saveOnBlur?: boolean;
};
export default function Editable({
  saveOnBlur,
  isButton,
  display,
  emptyDisplay,
  children,
  editing,
  setEditing,
  onSave,
  clickToEdit,
}: EditableProps) {
  return (
    <div className={"flex flex-col md:flex-row gap-x-2 items-center"}>
      {!editing && (
        <div className={"flex gap-x-2"}>
          {!clickToEdit && (
            <div>
              {display}
              {!display && emptyDisplay && <div>{emptyDisplay}</div>}
            </div>
          )}
          {clickToEdit && (
            <button className={"link"} onClick={() => setEditing(true)}>
              {display}
              {!display && emptyDisplay && <div>{emptyDisplay}</div>}
            </button>
          )}
          {!clickToEdit && (
            <button
              className={"link text-sm"}
              onClick={() => {
                setEditing(true);
              }}
            >
              Edit
            </button>
          )}
        </div>
      )}
      {editing && (
        <div
          className={"flex flex-col md:flex-row gap-2"}
          onBlur={saveOnBlur ? onSave : undefined}
        >
          <div>{children}</div>
          {!saveOnBlur && (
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
          )}
        </div>
      )}
    </div>
  );
}
