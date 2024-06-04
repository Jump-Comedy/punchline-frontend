import { useLazyGetDomainConfigQuery } from "@store/adsSlice";
import { useEffect, useState } from "react";
import { DomainConfig } from "@models/models";
import { FaCheck, FaX } from "react-icons/fa6";
import { FaCircleNotch } from "react-icons/fa";
import * as React from "react";
import { useErrorHandler } from "@hooks/error-handler";

export default function DomainStatus({ domain }: { domain: string }) {
  const [getDomainConfig] = useLazyGetDomainConfigQuery();
  const [domainConfig, setDomainDomainConfig] = useState<DomainConfig>();
  const [showHelp, setShowHelp] = useState(false);
  const [isChecking, setIsChecking] = useState<boolean>(false);
  const loadDomainConfig = useErrorHandler(
    async () => {
      setIsChecking(true);
      setDomainDomainConfig(undefined);
      const domain_config = await getDomainConfig(domain).unwrap();
      setDomainDomainConfig(domain_config);
      setIsChecking(false);
    },
    { onErrorHandler: () => setIsChecking(false) },
  );
  useEffect(() => {
    loadDomainConfig();
  }, [getDomainConfig]);

  if (!domain) return <div></div>;
  if (!domainConfig || isChecking)
    return (
      <div className={"flex gap-x-2"}>
        <div>
          <FaCircleNotch className={"fa-spin"} />{" "}
        </div>
        <div className={"text-xs"}>Checking domain configuration</div>
      </div>
    );
  return (
    <div>
      {!isChecking ? (
        <div>
          {!domainConfig.misconfigured ? (
            <div className={"flex items-center gap-x-2"}>
              <div>
                <FaCheck className={"text-green-600"} />
              </div>
              <div className={"text-xs"}>Domain configured correctly.</div>
            </div>
          ) : (
            <div className={"flex items-center gap-x-2"}>
              <div>
                <FaX className={"text-red-600"} />
              </div>
              <div className={"text-xs"}>
                Domain records not configured.{" "}
                <button
                  type={"button"}
                  className={"link"}
                  onClick={() => setShowHelp(true)}
                >
                  See how to fix it.
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div>
          <FaCircleNotch className={"fa-spin h-8 w-8"} />
        </div>
      )}

      {showHelp && (
        <dialog className="modal modal-open">
          <div className="modal-box">
            <p className="py-4 font-bold">How to fix domain configuration?</p>
            <p className={"mb-4"}>
              If you are adding a top-level domain like{" "}
              <span className={"font-semibold"}>example.com</span>, make sure
              you add the following DNS record to wherever your domain is
              hosted:
            </p>
            <pre>A @ 76.76.21.21</pre>
            <p className={"py-4"}>
              If you are configuring a sub-domain like{" "}
              <span className={"font-semibold"}>mysubdomain.example.com</span>,
              make sure you add the following DNS record to wherever your domain
              is hosted:
            </p>
            <pre>CNAME mysubdomain cname.vercel-dns.com.</pre>
            <p className={"mt-4"}>
              It may take upto 48 hours after you make the change for it to be
              reflected on this page. For help with this, contact
              info@mycomedytickets.com
            </p>
            <div className="modal-action">
              <button
                onClick={() => setShowHelp(false)}
                className={"btn btn-primary"}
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

// A @ 76.76.21.21
// CNAME testme cname.vercel-dns.com.
