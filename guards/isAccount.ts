import { Account } from "../models/models";

export function isAccount(obj: any): obj is Account {
  const o = obj as Account;
  return (
    o !== undefined && o.id !== undefined && o.productCategories !== undefined
  );
}
