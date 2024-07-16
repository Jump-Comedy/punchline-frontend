import CopyToClipboard from "@components/copy-to-clipboard";
import { FaCopy } from "react-icons/fa";
import * as React from "react";
import { ProductVariant } from "@models/models";

export default function ShowVariantInfo({
  variant,
  onClose,
}: {
  variant: ProductVariant;
  onClose: () => void;
}) {
  return (
    <dialog className="modal modal-open">
      <div className="modal-box">
        <h3 className="font-bold text-lg">Info</h3>
        <table className={"table"}>
          <tbody>
            <tr>
              <th>Show ID</th>
              <td>
                <div className={"flex items-center gap-x-2"}>
                  <div>{variant.id}</div>
                  <CopyToClipboard text={variant.id} message={"Copied Show ID"}>
                    <FaCopy />
                  </CopyToClipboard>
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        <div className="modal-action">
          {/* if there is a button in form, it will close the modal */}
          <button type={"button"} onClick={onClose} className="btn">
            Close
          </button>
        </div>
      </div>
    </dialog>
  );
}
