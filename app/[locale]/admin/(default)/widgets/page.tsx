"use client";
import Script from "next/script";
import ColorPicker from "@components/forms/color-picker";
import React, { useState } from "react";
import { DynamicWebComponent } from "@components/dynamic-web-component";
import useBrands from "@hooks/brands";

export default function Page() {
  const { brands } = useBrands();
  const [mainBgColor, setMainBgColor] = useState("#C31042");
  if (!brands) return <></>;
  return (
    <div>
      <div className={"grid grid-cols-2 gap-2"}>
        <div>
          <ColorPicker
            label={"Main Background Color"}
            onChange={(color: string) => setMainBgColor(color)}
          />
        </div>

        <div>
          {mainBgColor}
          <pre>{}</pre>
          <DynamicWebComponent
            tag="event-list"
            brand-id={brands[0].id}
            main-bg-color={mainBgColor}
          />
        </div>
      </div>
    </div>
  );
}
