import {useEffect, useState} from "react";
import {POS_CART_CONTEXT_KEY, PosContext} from "../utils/pos";
import {useCart} from "./cart";

export function usePosContext() {
    const cart = useCart()
    const [posContext, setPosContext] = useState<PosContext>()
    useEffect(() => {
        if (cart?.context && cart?.context[POS_CART_CONTEXT_KEY]) {
            console.log("if...", cart?.context)
            setPosContext(cart.context[POS_CART_CONTEXT_KEY] as PosContext)
        } else {
            console.log("else...")
            setPosContext(undefined)
        }
    }, [cart])

    return posContext
}