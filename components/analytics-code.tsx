import { AnalyticsCode } from "../models/models";
import Script from "next/script";
import { Order } from "@medusajs/medusa";
import { replaceAnalyticsCode } from "../analytics/replace-analytics-snippet";

export default function AnalyticsCodeSnippet({
  entity,
  order,
}: {
  entity: AnalyticsCode;
  order?: Order;
}) {
  return (
    <>
      {entity.analyticsCode ? (
        <Script
          id={`${Math.random()}`}
          dangerouslySetInnerHTML={{
            __html: replaceAnalyticsCode(entity.analyticsCode, order),
          }}
        />
      ) : (
        ""
      )}
    </>
  );
}
