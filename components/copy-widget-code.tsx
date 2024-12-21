import { useGetWidgetQuery } from "@store/adsSlice";
import { useCopyToClipboard } from "usehooks-ts";
import { getPathToWebComponentTagJs } from "@components/dynamic-web-component";
import { FaX } from "react-icons/fa6";
import toast from "react-hot-toast";

export default function CopyWidgetCode({
  widget_id,
  onCancel,
  onCopy,
}: {
  widget_id: number;
  onCancel: () => void;
  onCopy: () => void;
}) {
  const { data: widget } = useGetWidgetQuery(widget_id);
  const [copiedText, copy] = useCopyToClipboard();
  if (!widget) return <></>;

  return (
    <div className={"modal modal-open"}>
      <div className={"modal-box h-fit"}>
        <div className={"flex justify-end"}>
          <button onClick={() => onCancel()}>
            <FaX />
          </button>
        </div>
        {widget.type === "event-list" && (
          <div>
            <p className={"mb-2"}>
              Click the code to copy it. Then paste it on your website.
            </p>
            <textarea
              className={"w-full h-24 textarea textarea-bordered"}
              onClick={(e: any) => {
                copy(e.target.value);
                toast.success("Widget code copied");
                onCopy();
              }}
            >
              {`<script type="module" src="${getPathToWebComponentTagJs("event-list")}">
</script><event-list widget-id="${widget.id}"></event-list>'`}
            </textarea>
            <div className={"text-xs my-2"}>
              <p>Special Instructions for Wix:</p>
              <ul className={"list-disc"}>
                <li className={"ml-4"}>
                  Use the Custom Elements widget as shown{" "}
                  <a
                    target={"_blank"}
                    className={"link"}
                    href={
                      "https://support.wix.com/en/article/wix-editor-adding-a-custom-element-to-your-site"
                    }
                  >
                    here
                  </a>
                </li>
                <li className={"ml-4"}>
                  Use this as the Source URL:{" "}
                  <code>
                    https://webcomponents.jumpblvd.com/web-components/web-components.js
                  </code>
                </li>
                <li className={"ml-4"}>
                  Specify tag name as
                  <code>event-list</code>
                </li>
                <li className={"ml-4"}>
                  Specify attribute name <code>widget-id</code> with the value{" "}
                  <code>{widget.id}</code>
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
