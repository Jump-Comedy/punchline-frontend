import { Product } from "@models/models";
import { Field } from "@measured/puck";
import axios from "axios";

const field: Field<Product | undefined> = {
  type: "external",
  label: "Digital Product",
  showSearch: true,
  getItemSummary: (item: Product) => item.title,
  mapRow: (item: Product) => ({
    Name: item.title,
  }),
  fetchList: async ({ query }) => {
    const result = await axios.get(
      `${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}/admin/digital-products?account_id=${localStorage.getItem("accountId")}&limit=100&offset=0`,
      {
        headers: { "x-medusa-access-token": localStorage.getItem("api_token") },
        withCredentials: true,
      },
    );
    const products = result.data.items as Product[];
    return !query
      ? products
      : products.filter((b) => b.title.toLowerCase().includes(query));
  },
};

export default field;
