import { City } from "../models/models";

export function isCity(obj: any): obj is City {
  const o = obj as City;
  return o !== undefined && o.id !== undefined && o.id.startsWith("city");
}
