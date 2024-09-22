import { Product } from "@models/models";
import Image from "next/image";
import * as React from "react";
import { amplifyGet } from "@utils/fetch";
import Link from "next/link";
import { conslidatedShowtimesDisplay } from "@components/variant-info";

type MiniEventListProps = {
  slug: string;
};
export default async function MiniEventList({ slug }: MiniEventListProps) {
  const products = await getData(slug);
  return (
    <div className={"flex flex-col gap-y-4 max-w-xl mx-auto rounded"}>
      {products.map((p) => (
        <div key={p.id} className={"flex bg-gray-800  items-center rounded"}>
          <div className="avatar flex">
            <div className="w-16 rounded">
              <Link href={`/e/${p.handle}`}>
                {p.thumbnail && (
                  <Image
                    alt={p.title}
                    src={p.thumbnail}
                    height={150}
                    width={150}
                  />
                )}
              </Link>
            </div>
          </div>
          <div className={"flex flex-col bg-gray-800 items-center w-full"}>
            <div className={"font-bold"}>
              <Link className={"text-white"} href={`/e/${p.handle}`}>
                {p.title}
              </Link>
            </div>
            <div className={"text-white"}>
              {conslidatedShowtimesDisplay(p, { hidePast: true })}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

async function getData(slug: string): Promise<Product[]> {
  return (await amplifyGet(`/store/slugs/${slug}/events`)).data;
}
