import {useEffect, useState} from "react";
import {POS_CART_CONTEXT_KEY} from "../utils/pos";
import {useCart} from "./cart";
import {PosContext} from "../models/models";

export function usePosContext() {
    const cart = useCart()
    const [posContext, setPosContext] = useState<PosContext>()
    useEffect(() => {
        if (cart?.context && cart?.context[POS_CART_CONTEXT_KEY]) {
            setPosContext(cart.context[POS_CART_CONTEXT_KEY] as PosContext)
        } else {
            setPosContext(undefined)
        }
    }, [cart])

    return posContext
}