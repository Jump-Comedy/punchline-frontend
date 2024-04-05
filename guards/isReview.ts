import { Review } from "../models/models";

export function isReview(obj: any): obj is Review {
  const p = obj as Review;
  return p && p.id !== undefined;
}
