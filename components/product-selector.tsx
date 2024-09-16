import { MeiliSearch } from "meilisearch";
import React, { useCallback } from "react";
import AsyncSelect from "react-select/async";
import { Product } from "@models/models";
import { useAccount } from "@hooks/account";
const md5 = require("md5");
const client = new MeiliSearch({
  host: process.env.NEXT_PUBLIC_MEILISEARCH_HOST as string,
  apiKey: process.env.NEXT_PUBLIC_MEILISEARCH_API_KEY as string,
});

type ProductSelectorProps = {
  defaultValue?: Product[];
  multi?: boolean;
  label?: string;
  onChange: (values: any) => void;
};

export default function ProductSelector({
  defaultValue = [],
  onChange,
  label = "Products",
}: ProductSelectorProps) {
  const { account } = useAccount();
  const loadOptions = useCallback(
    (query: string, cb: any) => {
      const minCharsBeforeSearching = 3;
      if (query && query.length >= minCharsBeforeSearching) {
        client
          .multiSearch({
            queries: ["products-admin"].map((index) => ({
              q: query,
              indexUid: index,
              filter: account
                ? `accountIdHash = ${md5(account.id)}`
                : undefined,
            })),
          })
          .then((result) => cb(result.results.flatMap((r) => r.hits)));
      }
    },
    [account],
  );
  return (
    <div>
      <div className={"form-control"}>
        <div className={"label"}>
          <span className={"label-text"}>{label}</span>
        </div>
        <AsyncSelect
          defaultValue={defaultValue}
          isMulti
          cacheOptions
          getOptionValue={(v: Product) => v.id}
          getOptionLabel={(v: Product) => v.title}
          defaultOptions
          onChange={onChange}
          loadOptions={loadOptions}
        />
      </div>
    </div>
  );
}
