import React from "react";
import { Venue } from "@models/models";
import { useSelector } from "react-redux";
import {
  BRAND_THEME_SETTING_KEYS,
  selectBrandThemeSetting,
} from "@store/site-slice";

export function CityName({ venue }: { venue: Venue }) {
  const card_background_color = useSelector(
    selectBrandThemeSetting(BRAND_THEME_SETTING_KEYS.card_background_color),
  );
  const card_text_color = useSelector(
    selectBrandThemeSetting(BRAND_THEME_SETTING_KEYS.card_text_color),
  );

  if (!card_background_color || !card_text_color) return <></>;
  return (
    <div
      style={{ backgroundColor: card_background_color, color: card_text_color }}
      className="font-sans p-1 bg-accent uppercase text-sm text-center"
    >
      {venue.is_virtual ? (
        <span>Virtual Event</span>
      ) : (
        <span>
          {venue.city && (
            <>
              {venue.city.name}, {venue.province}
            </>
          )}
          {!venue.city && (
            <>
              {venue.province}, {venue.country}
            </>
          )}
        </span>
      )}
    </div>
  );
}
