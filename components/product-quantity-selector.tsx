import React, {useEffect, useRef, useState} from "react";

type ProductQuantitySelectorProps = {
    setSelectedQuantity: (quantity: number) => void
}
export default function ProductQuantitySelector({setSelectedQuantity}: ProductQuantitySelectorProps) {

    const [showManualQuantity, setShowManualQuantity] = useState(false)
    const quantityRef = useRef<HTMLInputElement>(null)
    const [quantity, setQuantity] = useState(2)

    useEffect(() => {
        if (quantityRef.current)
            quantityRef.current.focus()
    }, [quantityRef, showManualQuantity])

    const updateQuantity = (quantity: string) => {
        if (quantity.trim() === '') return
        if (quantity === '10+') {
            setShowManualQuantity(true)
            return;
        }
        const numQuantity = parseInt(quantity)
        if (isNaN(numQuantity)) return;
        setSelectedQuantity(numQuantity)
    }

    return <><label htmlFor="quantity" className="block text-sm font-medium text-gray-700">
        Quantity
    </label>
        {!showManualQuantity ? <select
                id="quantity"
                name="location"
                onChange={(e) => updateQuantity(e.target.value)}
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                defaultValue={quantity}
            >
                <option>1</option>
                <option>2</option>
                <option>3</option>
                <option>4</option>
                <option>5</option>
                <option>6</option>
                <option>7</option>
                <option>8</option>
                <option>9</option>
                <option>10</option>
                <option>10+</option>
            </select> :
            <input ref={quantityRef} autoComplete={"off"} name={"quantity"} type={"text"} onChange={e => updateQuantity(e.target.value)}
                   className="mt-1 block w-24 pl-3 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md" />}
    </>
}