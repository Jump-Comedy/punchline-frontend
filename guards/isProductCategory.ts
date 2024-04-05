import { ProductCategory } from "../models/models";

export function isProductCategory(obj: any): obj is ProductCategory {
  const p = obj as ProductCategory;
  return p.id !== undefined && p.handle !== undefined;
}
