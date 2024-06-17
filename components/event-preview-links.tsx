import Link from "next/link";
import { FaCopy, FaExternalLinkAlt, FaQrcode } from "react-icons/fa";
import { makeSlugUrl } from "../utils/slug";
import QrCode from "./qr-code";
import slugify from "slugify";
import CopyUrl from "@components/copy-url";

type EventPreviewLinksProps = {
  id?: string;
  handle: string;
  isGiftCard?: boolean;
};
export default function EventPreviewLinks({
  id,
  handle,
  isGiftCard = false,
}: EventPreviewLinksProps) {
  return (
    <>
      {id && (
        <div className={"flex gap-4"}>
          <Link
            className="float-right btn btn-accent btn-xs"
            target={"_blank"}
            href={`/store/events/view/${id}/preview`}
          >
            <FaExternalLinkAlt />
            &nbsp;&nbsp;Preview
          </Link>
          <CopyUrl path={`/e/${handle}`}>
            <div className="float-right btn btn-accent btn-xs">
              <FaCopy />
              {isGiftCard ? "Copy Gift Card URL" : "Copy Event URL"}
            </div>
          </CopyUrl>

          <QrCode
            data={makeSlugUrl(`e/${handle}`)}
            buttonClassNames={"btn btn-accent btn-xs"}
            fileNameWithoutExtension={`${slugify(handle)}-qr-code`}
            showLinkOnly={true}
            downloadLinkText={
              <div className={"flex gap-x-1 items-center"}>
                <FaQrcode />
                <div>Download QR Code</div>
              </div>
            }
          />
        </div>
      )}
    </>
  );
}
