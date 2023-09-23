import {usePosContext} from "../hooks/pos-context";
import {useMedusa} from "../hooks/medusa";
import {useCartId} from "../hooks/cart-id";
import {useAppDispatch} from "../store/store";
import {replaceCart} from "../store/cart-slice";
import {POS_CART_CONTEXT_KEY} from "../utils/pos";
import {FaStopCircle} from "react-icons/all";

export default function PosActivatedMessage() {

    const posContext = usePosContext()
    const cartId = useCartId()
    const {medusa} = useMedusa()
    const dispatch = useAppDispatch()

    const removePosContext = () => {
        if (cartId) {
            medusa.carts.update(cartId, {context: {[POS_CART_CONTEXT_KEY]: null}}).then( r => dispatch(replaceCart(r.cart)))
        }
    }

    return <>{posContext && <div className={"bg-yellow-400 w-full flex gap-x-4 justify-center"}>
        <div className="text-black text-xl p-4 text-center">In-Person Payment Mode for {posContext.posLocation.account.name}</div>
        <button className={"text-black font-bold"} onClick={removePosContext}><FaStopCircle className={"text-xl text-red-500 hover:text-black"}/> </button>
    </div>}</>
}