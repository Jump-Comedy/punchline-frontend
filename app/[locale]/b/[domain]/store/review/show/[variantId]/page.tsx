import { getVariantDisplayTitle } from "@components/variant-info";
import { ProductVariant } from "@models/models";
import { get } from "@utils/fetch";
import Image from "next/image";
import Rating from "@components/rating";
import { PageName } from "@components/page-name";
import React from "react";

export default async function Page(props: any) {
  const params = await props.params;
  const variant = await getData(params.variantId);

  return (
    <>
      {" "}
      <PageName title={`Post a Review`} />
      <div className={"flex flex-col"}>
        <div className={"flex w-full gap-4 m-4"}>
          <div className="avatar">
            <div className="w-24 rounded-xl">
              <Image
                alt={variant.product.title}
                src={variant.product.thumbnail as string}
                width={200}
                height={200}
              />
            </div>
          </div>
          <div>
            <div className={"text-2xl"}>{variant.product.title}</div>
            <div className={"text-gray-500"}>
              {getVariantDisplayTitle(variant, false)}
            </div>
          </div>
        </div>
        <div className={"flex flex-col gap-y-6"}>
          <div className={"flex flex-col gap-4"}>
            <div className={"text-xl font-bold"}>How was the show?</div>
            <div>
              <Rating autoRate={true} variantId={variant.id} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

async function getData(variantId: string): Promise<ProductVariant> {
  const result = (await get(
    `/store/variants/${variantId}?expand=options,reviews,product,variantParticipants,variantParticipants.participant`,
  )) as { variant: ProductVariant };
  return result.variant;
}
