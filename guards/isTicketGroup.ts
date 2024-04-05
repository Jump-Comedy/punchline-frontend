import { TicketGroup } from "../models/models";

export function isTicketGroup(obj: any): obj is TicketGroup {
  const p = obj as TicketGroup;
  return p.id !== undefined && p.tickets !== undefined && p.tickets !== null;
}
