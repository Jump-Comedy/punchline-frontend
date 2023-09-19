import {toast} from "react-toastify";
import {toastOptions} from "../utils/toast-options";

export function useMedusaResponseHandler(func: any) {
    return async (a: any) => {
        try {
            await func(a)
        } catch (e: any) {
            toast.warn("Incomplete information entered", toastOptions)
        }
    }
}