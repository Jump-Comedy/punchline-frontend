import { Product } from "../models/models";

export function isProduct(obj: any): obj is Product {
  const p = obj as Product;
  return p.id !== undefined && p.variants !== undefined;
}
