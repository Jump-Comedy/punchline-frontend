import { Participant } from "../models/models";

export function isParticipant(obj: any): obj is Participant {
  const p = obj as Participant;
  return (
    p !== undefined &&
    p !== null &&
    p.id !== undefined &&
    p.profile !== undefined
  );
}
