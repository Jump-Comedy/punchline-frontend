import useBrands from "@hooks/brands";
import { FaCopy } from "react-icons/fa6";
import CopyToClipboard from "@components/copy-to-clipboard";
import React, { useState } from "react";
import Link from "next/link";
import QrCode from "@components/qr-code";
import { FaQrcode } from "react-icons/fa";
import usePlatformUrl from "@hooks/platform-url";

type CopyUrlProps = {
  path: string;
  children: React.ReactNode;
  onCopy?: () => void;
};

const Input = ({ value }: { value: string }) => (
  <div className={"w-full"}>
    <input
      onClick={(e: any) => e.target.select()}
      type={"text"}
      className={"text-xs w-72 rounded border p-1"}
      value={value}
    />
  </div>
);

const SingleUrl = ({
  url,
  onCopy,
  label,
}: {
  label: string;
  url: string;
  onCopy: () => void;
}) => (
  <div className={"flex flex-col items-center gap-y-2 w-full"}>
    <div className={"font-semibold"}>{label}</div>
    <div>
      <Input value={url} />
    </div>
    <div className={"flex flex-row gap-x-2"}>
      <div>
        <CopyToClipboard onCopy={onCopy} text={url} message={"Copied URL"}>
          <div
            className={
              "text-sm flex gap-x-2 items-center bg-primary rounded text-white px-3"
            }
          >
            <div>Copy URL</div>
            <div>
              <FaCopy />
            </div>
          </div>
        </CopyToClipboard>
      </div>
      <div>
        <QrCode
          onDownload={onCopy}
          message={"Downloaded QR Code"}
          showLinkOnly={true}
          data={url}
          fileNameWithoutExtension={"qr-code"}
        >
          <button
            className={
              "text-sm flex gap-x-2 items-center bg-primary rounded text-white px-3"
            }
          >
            <div>Download QR Code</div>
            <div>
              <FaQrcode />
            </div>
          </button>
        </QrCode>
      </div>
    </div>
  </div>
);

function getDomainUrl(domain: string, path: string) {
  return `${window.location.protocol}//${domain}${path}`;
}
export default function CopyUrl({ path, children, onCopy }: CopyUrlProps) {
  const { brands } = useBrands();
  const [showModal, setShowModal] = useState(false);
  const { makeUrl } = usePlatformUrl();
  const is_live_view = path.startsWith("/live");

  if (!brands || !makeUrl) return <div></div>;
  return (
    <div>
      <button type={"button"} onClick={() => setShowModal(true)}>
        {children}
      </button>
      {showModal && (
        <dialog className="modal modal-open">
          <div className="modal-box">
            <div className={"flex flex-col gap-y-6 items-center w-full"}>
              <div className={"flex flex-col gap-1 items-center"}>
                <h3 className={"font-bold text-lg"}>Copy URL</h3>
              </div>
              <SingleUrl
                label={"URL"}
                key={"jump"}
                url={
                  is_live_view
                    ? `${process.env.NEXT_PUBLIC_ADS_SERVICE_BASE_URL}${path}`
                    : makeUrl(path)
                }
                onCopy={() => {
                  if (onCopy) onCopy();
                  setShowModal(false);
                }}
              />
              {!is_live_view && (
                <>
                  {brands.filter((b) => !!b.domain).length !== 0 ? (
                    <>
                      {brands
                        .filter((b) => !!b.domain)
                        .map((b) => (
                          <SingleUrl
                            label={`${b.domain} URL`}
                            key={b.id}
                            url={getDomainUrl(b.domain, path)}
                            onCopy={() => {
                              if (onCopy) onCopy();
                              setShowModal(false);
                            }}
                          />
                        ))}
                    </>
                  ) : (
                    <div>
                      You can add custom domains under{" "}
                      <Link className={"link"} href={"/admin/brands"}>
                        Brands &amp; Pages
                      </Link>
                    </div>
                  )}
                </>
              )}
            </div>
            <div className={"modal-action"}>
              <button
                type={"button"}
                className={"btn"}
                onClick={() => {
                  setShowModal(false);
                }}
              >
                Close
              </button>
            </div>
          </div>
        </dialog>
      )}
    </div>
  );
}
