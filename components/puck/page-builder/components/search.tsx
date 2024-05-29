import React from "react";

import { ComponentConfig } from "@measured/puck";
import SearchBox from "@components/search-box";

export type SearchProps = {};

export const Search: ComponentConfig<SearchProps> = {
  label: "Search",

  render: ({}: SearchProps) => {
    return <SearchBox indexes={["products"]} />;
  },
};
