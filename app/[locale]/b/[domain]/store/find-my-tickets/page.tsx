"use client";
import { PageNameNew } from "@components/page-name-new";
import FindMyTickets from "@components/find-my-tickets";
import { useSelector } from "react-redux";
import {
  BRAND_THEME_SETTING_KEYS,
  selectBrandThemeSetting,
  selectBrandThemeText,
} from "@store/site-slice";
import { useDocumentTitle } from "usehooks-ts";

export default function Page() {
  const find_my_tickets_label = useSelector(
    selectBrandThemeText(BRAND_THEME_SETTING_KEYS.find_my_tickets_label),
  );
  const site_background_color = useSelector(
    selectBrandThemeSetting(BRAND_THEME_SETTING_KEYS.site_background_color),
  );
  useDocumentTitle(find_my_tickets_label);
  const site_text_color = useSelector(
    selectBrandThemeSetting(BRAND_THEME_SETTING_KEYS.site_text_color),
  );
  useDocumentTitle(find_my_tickets_label);
  return (
    <div
      className={"p-4"}
      style={{ color: site_text_color, backgroundColor: site_background_color }}
    >
      <PageNameNew title={find_my_tickets_label} />
      <FindMyTickets />
    </div>
  );
}
