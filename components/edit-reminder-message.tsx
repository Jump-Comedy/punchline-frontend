import * as React from "react";
import { useState } from "react";

type EditReminderMessageProps = {
  show: boolean;
  defaultValue?: string;
  onSave: (message: string) => void;
  onCancel: () => void;
};
export default function EditReminderMessage({
  show,
  defaultValue,
  onSave,
  onCancel,
}: EditReminderMessageProps) {
  const [message, setMessage] = useState(defaultValue ? defaultValue : "");

  return (
    <dialog className={`modal ${show ? "modal-open" : ""}`}>
      <div className="modal-box">
        <h3 className="font-bold text-lg">Reminder Message</h3>
        <div className={"flex flex-col gap-y"}>
          <p className="py-4">
            The reminder email already contains show and venue information. You
            can optionally add some text that will appear at the beginning of
            the message. Makes sure to save the event after making any changes.
          </p>
          <textarea
            defaultValue={defaultValue}
            onChange={(e: any) => setMessage(e.target.value)}
            className={"textarea input-bordered"}
            name={""}
          />
        </div>

        <div className="modal-action">
          <button type={"button"} className="btn" onClick={() => onCancel()}>
            Cancel
          </button>
          <button
            type={"button"}
            className="btn btn-primary"
            onClick={() => onSave(message)}
          >
            Save
          </button>
        </div>
      </div>
    </dialog>
  );
}
