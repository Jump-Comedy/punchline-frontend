"use client";
import * as React from "react";
import { useEffect, useState } from "react";
import { PriceList } from "@medusajs/medusa";
import { PageName } from "@components/page-name";
import "react-datepicker/dist/react-datepicker.css";
import { getVariantShowtimeOnly } from "@components/variant-info";
import { Product, ProductVariant } from "@models/models";
import _ from "lodash";
import { useLazyGetProductQuery } from "@store/apiSlice";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import VariantPricing from "@components/variant-pricing";
import useLiveViewUrl from "@hooks/create-liveview-url";

export default function Page({ params }: any) {
  const [getProduct] = useLazyGetProductQuery();
  const [product, setProduct] = useState<Product>();
  const [priceLists, setPriceLists] = useState<PriceList[]>();
  const [variant, setVariant] = useState<ProductVariant>();
  const [render, setRender] = useState(0);
  const { createLiveViewUrl } = useLiveViewUrl();
  useEffect(() => {
    if (!product) return;
    const variant = product?.variants.find((v) => v.id === params.variantId);
    setVariant(variant);
    const priceLists = _.uniqBy(
      variant?.prices.filter((p) => p.price_list).map((p) => p.price_list),
      (p) => p?.id,
    );
    setPriceLists(priceLists as PriceList[]);
  }, [product, params.variantId]);

  useEffect(() => {
    getProduct({ product_id: params.productId }).then((p) =>
      setProduct(p.data),
    );
  }, [render, getProduct, params.productId]);

  if (!priceLists || !product || !variant || !createLiveViewUrl) return <></>;
  return (
    <div>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink
          href={createLiveViewUrl("/live/events")}
          text={"Manage Events"}
        />
        <BreadcrumbsLink
          href={`/admin/events/${product.id}/edit`}
          text={`Edit ${product.title}`}
        />
        <BreadcrumbsLastItem text={"Manage Prices"} />
      </BreadcrumbsWrapper>
      <PageName
        title={`Price Lists: ${product.title} / ${getVariantShowtimeOnly(variant)}`}
      />
      <VariantPricing
        onUpdate={() => setRender((r) => r + 1)}
        variant={variant}
      />
    </div>
  );
}
