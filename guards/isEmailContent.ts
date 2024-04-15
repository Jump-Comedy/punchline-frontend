import { EmailContent } from "../models/models";

export function isEmailContent(obj: any): obj is EmailContent {
  const o = obj as EmailContent;
  return o !== undefined && o.subject !== undefined && o.body !== undefined;
}
