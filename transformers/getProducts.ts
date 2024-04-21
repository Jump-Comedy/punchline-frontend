import { productTransformer } from "./getProduct";
import { Product } from "../models/models";
import _ from "lodash";

export function productsTransformer(response: { products: Product[] }) {
  if (!response.products || response.products.length === 0) return [];
  let result = response.products.map((p) => productTransformer(p));
  console.log("DUMPY ", result);
  // We need to do this as we no longer sort products based on date in backend
  result.sort((a, b) => {
    const aMaxStartsAt =
      _.max(
        a.activeVariants
          .filter((v) => v.startsAt !== undefined)
          .map((v) => v.startsAt),
      ) || "1999-01-01T00:00";
    const bMaxStartsAt =
      _.max(
        b.activeVariants
          .filter((v) => v.startsAt !== undefined)
          .map((v) => v.startsAt),
      ) || "1999-01-01T00:00";
    return aMaxStartsAt.localeCompare(bMaxStartsAt);
  });
  result = result.filter((p) => {
    console.log(
      "DEBUG: ",
      p.title,
      p.displayStrategy,
      p.displayStrategy !== "do-not-show-in-lists",
    );
    return p.displayStrategy !== "do-not-show-in-lists";
  }); // for Omid's show
  return result;
}
