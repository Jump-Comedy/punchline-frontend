import {Button, List, MenuItem, Select, TextField} from "@mui/material";
import {useEffect, useState} from "react";
import {addLineItemToCart} from "../../../store/cart-slice";
import StoreLayout from "../../../components/layout/store-layout";
import {useAppDispatch} from "../../../store/store";
import {useGetProductsQuery} from "../../../store/apiSlice";


type ProductRow = {
    productId: string;
    variantId: string;
    quantitySelected: number
}
export default function ProductList() {
    const {
        data: products = [],
        isError: isGetProductsError,
        isSuccess: isGetProductsSuccess
    }  = useGetProductsQuery()
    const [selectedTracker, setSelectedTracker] = useState<ProductRow[]>([])
    const dispatch = useAppDispatch();

    useEffect(() => {
        const t = products.map(p => { return {productId: p.id, variantId: p.variants[0].id, quantitySelected: 2} })
        setSelectedTracker(t);

    }, [products])

    const updateSelected = (p: string, v: string) => {
        setSelectedTracker(s => {
            const newValue = s.map(m => {
                if (m.productId === p) {
                    m.variantId = v
                }
                return m;
            })
            return newValue
        })
    }

    const updateQuantitySelected = (p: string, q: number) => {
        setSelectedTracker(s => {
            const newValue = s.map(m => {
                if (m.productId === p) {
                    m.quantitySelected = q
                }
                return m;
            })
            return newValue
        })
    }

    const addToCart = async (productId: string) => {
        const found = selectedTracker.find(s => s.productId === productId)
        if (found !== undefined) {
            const lineItem = {
                variant_id: found.variantId,
                quantity: found.quantitySelected
            };
                await dispatch(addLineItemToCart(lineItem));


        }
    }
    return <StoreLayout>  <List>
            {products && products.map((p, pidx) => (
                <div className="grid grid-cols-4 gap-4" key={p.id}>
                    <div>
                     {p.title}
                    </div>
                    <div>
                        <Select defaultValue={p.variants[0].id} onChange={(e) => updateSelected(p.id, e.target.value)}>
                            {p.variants.map((v, i) =>
                                <MenuItem key={v.id} value={v.id}>
                                  <>{v.metadata?.startDateTime} - {v.prices[0].currency_code} ${v.prices[0].amount/100}</>
                                </MenuItem>)}
                        </Select>
                    </div>
                    <div>
                        <TextField defaultValue={2} onChange={(e) => updateQuantitySelected(p.id, parseInt(e.target.value))} name={"quantity"} />
                    </div>
                    <div>
                        <Button onClick={() => addToCart(p.id)}>Add to Cart</Button>
                    </div>
                </div>
            ))}
        </List>
    </StoreLayout>
}
