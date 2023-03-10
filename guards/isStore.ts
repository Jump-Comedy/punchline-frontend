import {Store} from "../models/models";

export function isStore(obj: any): obj is Store {
    const p = obj as Store
    return p.id !== undefined && p.default_currency !== undefined
}