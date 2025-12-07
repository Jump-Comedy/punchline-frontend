import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageName } from "@components/page-name";
import {
  generateMetadataBySlug,
  getTransformedProductBySlug,
} from "@utils/product-page-utils";
import { notFound } from "next/navigation";

export default async function Page(props: any) {
  const params = await props.params;
  const product = await getTransformedProductBySlug(params.slug);
  if (!product) {
    return notFound();
  }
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

export async function generateMetadata(props: any): Promise<Metadata> {
  const params = await props.params;
  return await generateMetadataBySlug(params.slug);
}
