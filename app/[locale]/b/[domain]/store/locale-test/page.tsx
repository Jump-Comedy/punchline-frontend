"use client";
import { useTranslations } from "use-intl";
import { useCookies } from "react-cookie";

export default function Page() {
  const t = useTranslations("HomePage");
  const [cookies, setCookie, removeCookie] = useCookies();

  return (
    <div>
      <div>Value is {t("title")}</div>

      <div>
        <button
          className={"btn btn-primary"}
          onClick={() => {
            setCookie("locale", "en-US");
          }}
        >
          Set En
        </button>
        <button
          className={"btn btn-primary"}
          onClick={() => {
            setCookie("locale", "fr-CA");
          }}
        >
          Set Fr
        </button>
        <button
          className={"btn btn-primary"}
          onClick={() => {
            setCookie("locale", "nl-NL");
          }}
        >
          Set NL
        </button>
      </div>
      <div>
        <pre>{JSON.stringify(cookies, null, 2)}</pre>
      </div>
    </div>
  );
}
