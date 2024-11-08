import * as React from "react";
import { useTranslations } from "use-intl";

export default function CheckoutFieldsHeader() {
  const t = useTranslations("CheckoutFieldsHeader");
  return (
    <div className={"flex flex-col"}>
      <h2 className="text-lg font-medium text-gray-900 mt-4 md:mt-0">
        {t("title")}
      </h2>
      <div className={"text-xs"}>
        {t.rich("required_fields_message", {
          required_asterisk: (chunks) => (
            <sup className={"font-bold text-md text-red-600"}>{chunks}</sup>
          ),
        })}
      </div>
    </div>
  );
}
