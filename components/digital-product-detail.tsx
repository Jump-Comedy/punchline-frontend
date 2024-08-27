import { Product } from "@models/models";

export default function DigitalProductDetail({
  product,
}: {
  product: Product;
}) {
  return <pre>{JSON.stringify(product, null, 2)}</pre>;
}
