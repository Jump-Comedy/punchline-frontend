import CopyToClipboard from "@components/copy-to-clipboard";
import { FaCopy } from "react-icons/fa";
import * as React from "react";
import { Product, ProductVariant } from "@models/models";
import CopyUrl from "@components/copy-url";

export default function ShowVariantInfo({
  variant,
  onClose,
  product,
}: {
  variant: ProductVariant;
  onClose: () => void;
  product: Product;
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
            <tr>
              <th>Show-specific URL</th>
              <td>
                <div className={"flex items-center gap-x-2"}>
                  <CopyUrl
                    path={`/e/${product.handle}?variant_id=${variant.id}`}
                  >
                    <div className="flex gap-2 items-center">
                      <div>Copy URL</div>
                      <FaCopy className={"text-gray-500 "} />
                    </div>{" "}
                  </CopyUrl>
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
