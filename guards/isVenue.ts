import { Venue } from "../models/models";

export function isVenue(obj: any): obj is Venue {
  const p = obj as Venue;
  return (
    p !== undefined &&
    p.id !== undefined &&
    p.address !== undefined &&
    p.arrangements !== undefined
  );
}
