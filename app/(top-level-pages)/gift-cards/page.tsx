import { getAllGiftCardsByRegion } from "@utils/get-products-helpers";
import { GiftCardList } from "@components/gift-card-list";

export default async function Page() {
  const products = await getAllGiftCardsByRegion();

  return <GiftCardList products={products} />;
}
