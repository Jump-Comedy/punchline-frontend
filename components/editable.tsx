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
import { isMobile } from "react-device-detect";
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
  const editContent = (
    <div
      className={"flex flex-col gap-2"}
      onBlur={saveOnBlur ? onSave : undefined}
    >
      <div>{children}</div>
      {!saveOnBlur && (
        <div className={"flex gap-2 flex-row-reverse"}>
          <button
            onClick={isButton && onSave ? onSave : undefined}
            type={isButton ? "button" : "submit"}
            className={
              "link text-sm bg-jump text-white rounded p-1 no-underline"
            }
          >
            Save
          </button>
          <button
            type={"button"}
            onClick={() => setEditing(false)}
            className={"link text-sm bg-gray-100 rounded p-1 no-underline"}
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
  return (
    <div className={"flex flex-col gap-x-2"}>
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
              className={"link text-xs text-gray-500 no-underline"}
              onClick={() => {
                setEditing(true);
              }}
            >
              Edit
            </button>
          )}
        </div>
      )}
      {editing &&
        (isMobile ? (
          <div className={"modal modal-open"}>
            <div className={"modal-box w-full overflow-visible h-fit"}>
              {editContent}
            </div>
          </div>
        ) : (
          <div className={"max-w-full sm:w-full md:min-w-96"}>
            {editContent}
          </div>
        ))}
    </div>
  );
}
