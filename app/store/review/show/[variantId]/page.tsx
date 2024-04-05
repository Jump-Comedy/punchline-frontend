import { getVariantDisplayTitle } from "../../../../../components/variant-info";
import { ProductVariant } from "../../../../../models/models";
import { get } from "../../../../../utils/fetch";
import Image from "next/image";
import Rating from "../../../../../components/rating";
import { PageName } from "../../../../../components/page-name";
import React from "react";

export default async function Page({ params }: any) {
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
          <div className="divider bg-accent h-1"></div>
          <div className={"flex gap-4 flex-col"}>
            {variant.variantParticipants.map((vp) => (
              <React.Fragment key={vp.participant.id}>
                <div className={"flex items-center"}>
                  <Image
                    alt="team"
                    height={200}
                    width={200}
                    className="w-24 h-24 bg-gray-100 object-cover object-center flex-shrink-0 rounded-full mr-4"
                    src={
                      vp.participant.picture
                        ? vp.participant.picture
                        : "https://external-preview.redd.it/fBai3DKZrSGf3YRd89f9pUHJua_lyGNS3LF0I-joA8Y.jpg?auto=webp&s=a2792118a8b080350240abc745d3ca6e53f18ca1"
                    }
                  />
                  <div className={"text-xl font-bold"}>
                    How was {vp.participant.name}?
                  </div>
                </div>
                <div>
                  <Rating
                    autoRate={false}
                    variantId={variant.id}
                    participantId={vp.participant.id}
                  />{" "}
                </div>
                <div className="divider bg-accent h-1"></div>
              </React.Fragment>
            ))}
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
