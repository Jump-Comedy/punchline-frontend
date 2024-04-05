import { productTransformer } from "../../../../transformers/getProduct";
import {
  getProductBySlug,
  getProductIdBySlug,
} from "../../../../utils/get-products-by-region";
import { Metadata } from "next";
import { generateProductMetadata } from "../../../../utils/generate-metadata";
import Image from "next/image";
import Link from "next/link";
import { PageName } from "../../../../components/page-name";

export default async function Page({ params }: any) {
  const product = await getData(params.slug);
  const comics = product.variants
    .flatMap((v) => v.variantParticipants)
    .map((vp) => vp.participant);
  return (
    <div>
      <PageName title={product.title} />
      <div className={"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2"}>
        {comics.map((c) => (
          <div
            key={c.id}
            className="bg-gray-200 p-4  rounded flex flex-col gap-2 justify-between items-center"
          >
            <div className={"text-3xl font-bold"}>
              <div>{c.name}</div>
            </div>
            <figure>
              <Link href={`/${c.slug}`}>
                <Image
                  className={"object-none"}
                  width={300}
                  height={300}
                  src={c.picture}
                  alt={c.name}
                />
              </Link>
            </figure>
            <div className={"flex justify-center justify-self-end"}>
              <Link href={`/${c.slug}`} className="btn btn-primary">
                Buy a Drink
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

async function getData(slug: string) {
  return productTransformer(await getProductBySlug(slug));
}

export async function generateMetadata({ params }: any): Promise<Metadata> {
  return await generateProductMetadata(await getProductIdBySlug(params.slug));
}
