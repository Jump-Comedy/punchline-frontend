import { useState } from "react";

type ConfirmPromptProps = {
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  classNames?: string;
  buttonLabel: string | React.ReactNode;
  onConfirm: () => void | any;
  onCancel?: () => void;
};
export default function ConfirmPromptButton({
  buttonLabel,
  onCancel,
  classNames,
  onConfirm,
  title,
  description,
}: ConfirmPromptProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        className={`${classNames !== undefined ? classNames : "btn btn-primary"}`}
        onClick={(e: any) => {
          e.preventDefault();
          setOpen(true);
          return false;
        }}
      >
        {buttonLabel}
      </button>

      <dialog className={`overflow-visible modal ${open ? "modal-open" : ""}`}>
        <div className="modal-box">
          <h3 className="font-bold text-black text-lg">
            {title ? title : "Confirm"}
          </h3>
          <p className="py-4 text-black">
            {description ? description : "Are you sure?"}
          </p>
          <div className="modal-action">
            <div className="flex flex-row gap-2 w-full">
              <button
                className="btn btn-sm"
                onClick={() => {
                  setOpen(false);
                  if (onCancel) {
                    onCancel();
                  }
                }}
              >
                Cancel
              </button>
              <button
                className="btn btn-primary btn-sm"
                onClick={() => {
                  onConfirm();
                  setOpen(false);
                }}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
