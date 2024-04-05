import * as React from "react";
import { Product } from "../models/models";
import SmallThumbnail from "@components/small-thumbnail";

export default function SmallEventThumbnail({ product }: { product: Product }) {
  return (
    <SmallThumbnail title={product.title} url={product.thumbnail as string} />
  );
}
