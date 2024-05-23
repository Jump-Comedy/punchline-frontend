"use client";
import StoreLayout from "@components/layout/store-layout";
import React, { useEffect } from "react";
import { setSite } from "@store/site-slice";
import { fetchCart } from "@store/cart-slice";
import { LocationResult } from "@models/models";
import { useAppDispatch } from "@store/store";
import { useGetBrandByDomainQuery } from "@store/adsSlice";

async function initializeLocation() {
  let locationData: LocationResult | null;
  let locationDataString = localStorage.getItem("location");
  if (!locationDataString) {
    locationData = await getIpToLocation();
    if (locationData) {
      localStorage.setItem("location", JSON.stringify(locationData));
    }
  }
}

async function getIpToLocation(): Promise<LocationResult | null> {
  const result = await fetch("https://pro.ip-api.com/json?key=1F6fHO9M03mcW0O");
  if (result.status === 200) {
    const data = await result.json();
    if (data.status === "success") {
      return data;
    }
  }
  return null;
}
export default function Layout({ children, params }: any) {
  const domain = decodeURIComponent(params.domain);
  const { data: site } = useGetBrandByDomainQuery(domain);

  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!site) return;
    const load = async () => {
      await initializeLocation();
      dispatch(fetchCart());
      dispatch(setSite(site));
    };
    load();
  }, [site]);

  if (!site) return <></>;
  return (
    <StoreLayout>
      <div className="max-w-2xl mx-auto pb-24 pt-4 px-4 sm:px-6 lg:max-w-7xl lg:px-8">
        {children}
      </div>
    </StoreLayout>
  );
}
