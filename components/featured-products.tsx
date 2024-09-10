import Link from "next/link";
import Image from "next/image";
import { isMobile } from "react-device-detect";
import React from "react";
import { Product } from "@models/models";

export default function FeaturedProducts({ product }: { product: Product }) {
  return (
    <div className={"flex flex-col gap-y-4"}>
      {product.featured_products.length !== 0 && (
        <div className={"text-bold"}>Featured</div>
      )}
      {product.featured_products.map((fp) => (
        <Link key={fp.id} href={`/e/${fp.featured_product.handle}`}>
          <div className="w-full bg-base-100">
            <div className={"flex"}>
              <Image
                alt={fp.featured_product.title}
                src={fp.featured_product.thumbnail as string}
                width={0}
                height={0}
                sizes="100vw"
                style={{
                  maxHeight: isMobile ? "50px" : "75px",
                  width: "auto",
                  height: "auto",
                }}
              />
              <div className={"bg-white p-2 text-gray-900 flex items-center"}>
                {fp.featured_product.title}
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
