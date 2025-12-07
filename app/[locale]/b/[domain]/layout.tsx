"use client";
import StoreLayout from "@components/layout/store-layout";
import React, { useEffect, use } from "react";
import {
  BRAND_THEME_SETTING_KEYS,
  selectBrandThemeSetting,
  setBrand,
} from "@store/site-slice";
import { useAppDispatch } from "@store/store";
import { Message } from "@components/message";
import { useSelector } from "react-redux";
import Favicon from "react-favicon";
import Messages from "@components/messages";
import { usePathname } from "next/navigation";
import useGetBrandByUrlInfo from "@hooks/get-brand-by-url-info";

export default function Layout(props: any) {
  const params = use(props.params);

  const {
    children
  } = props;

  const { brand, status } = useGetBrandByUrlInfo(params.domain, usePathname());

  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!status || status !== "ok" || !brand) return;
    dispatch(setBrand(brand));
  }, [status]);

  const site_favicon_image = useSelector(
    selectBrandThemeSetting(BRAND_THEME_SETTING_KEYS.site_favicon_image),
  );

  if (!status || !site_favicon_image) return <></>;
  if (status === "not_found")
    return (
      <div>
        <Message
          type={"warning"}
          title={"Brand Not Found"}
          message={
            "This brand was not found. Please ensure a domain is configured or double check whether the website URL is correctly entered."
          }
        />
      </div>
    );
  return (
    <StoreLayout>
      <Favicon url={site_favicon_image} />
      <div className="max-w-2xl mx-auto pb-24 pt-4 px-4 sm:px-6 lg:max-w-7xl lg:px-8">
        <Messages />
        {children}
      </div>
    </StoreLayout>
  );
}
