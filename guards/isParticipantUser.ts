import { ParticipantUser } from "../models/models";

export function isParticipantUser(obj: any): obj is ParticipantUser {
  const p = obj as ParticipantUser;
  return (
    p !== undefined &&
    p !== null &&
    p.user !== undefined &&
    p.user !== null &&
    p.user.paymentDestination !== undefined &&
    p.user.paymentDestination !== null
  );
}
