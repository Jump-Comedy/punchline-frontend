import React, { useState } from "react";
import {
  FaArrowDown,
  FaArrowUp,
  FaExpand,
  FaSave,
  FaTrash,
} from "react-icons/fa";
import Toggle from "./toggle";
import { FormikProps } from "formik";
import { FaMinimize } from "react-icons/fa6";
import { ContentBlockDisplayFormat } from "../../models/models";

type ItemContainerProps = {
  formProps: FormikProps<any>;
  children: React.ReactNode;
  onDelete: () => void;
  onToggle?: () => void;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
  openByDefault?: boolean;
};
export default function ItemContainer({
  openByDefault,
  onToggle,
  onDelete,
  children,
  formProps,
  onMoveUp,
  onMoveDown,
}: ItemContainerProps) {
  const [open, setOpen] = useState(!!openByDefault);

  return (
    <div className={"bg-white border-jump border-2 rounded-xl flex flex-col"}>
      {formProps.values.displayFormat ===
        ContentBlockDisplayFormat.HIGHLIGHT && (
        <div
          className={
            "self-center w-full bg-jump p-1 rounded-t text-sm text-white text-center"
          }
        >
          Highlighted
        </div>
      )}
      <div className={"flex justify-items-stretch h-fit items-start p-4"}>
        <div className={"flex flex-col gap-y-2 pt-1"}>
          {onMoveUp && (
            <FaArrowUp
              className={"text-gray-500 hover:cursor-pointer"}
              onClick={() => onMoveUp()}
            />
          )}
          {onMoveDown && (
            <FaArrowDown
              className={"text-gray-500 hover:cursor-pointer"}
              onClick={() => onMoveDown()}
            />
          )}
        </div>
        <div className={"grow"}>
          <button
            type={"button"}
            className={"px-4 w-full items-center flex"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? (
              <div className={"pt-1"}>
                <FaMinimize className={"text-gray-500"} />
              </div>
            ) : (
              <div className={"flex gap-x-2 items-start"}>
                <div className={"pt-1"}>
                  <FaExpand className={"text-gray-500"} />
                </div>
                <div> {formProps.values.title}</div>
              </div>
            )}
          </button>
          {open && (
            <>
              <div className={"gap-x-2 flex items-center justify-end h-6"}>
                <div>
                  <FaSave
                    className={"hover:cursor-pointer"}
                    onClick={async () => {
                      await formProps.submitForm();
                    }}
                  />
                </div>
                {onToggle && (
                  <div>
                    <Toggle
                      enabled={formProps.values.enabled}
                      onClick={onToggle}
                    />
                  </div>
                )}
                <div>
                  <button type={"button"} onClick={onDelete}>
                    <FaTrash />
                  </button>
                </div>
              </div>
              <div className={"flex flex-col gap-4"}>{children}</div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
