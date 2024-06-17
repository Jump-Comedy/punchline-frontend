import { useCopyToClipboard } from "usehooks-ts";
import toast from "react-hot-toast";

export default function CopyToClipboard({
  children,
  text,
  message,
}: {
  children?: React.ReactNode;
  text: string;
  message?: string;
}) {
  const [copiedText, copy] = useCopyToClipboard();
  return (
    <div>
      <button
        onClick={() => {
          copy(text);
          toast.success(message ? message : "Copied text!");
        }}
      >
        {children}
      </button>
    </div>
  );
}
