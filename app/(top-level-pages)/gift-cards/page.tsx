import {
  getAllGiftCardsByRegion,
  getAllProductsByRegion,
} from "../../../utils/get-products-by-region";
import { GiftCardList } from "../../../components/gift-card-list";

export default async function Page() {
  const productsByRegion = await getAllGiftCardsByRegion();

  return <GiftCardList productsByRegion={productsByRegion} />;
}
