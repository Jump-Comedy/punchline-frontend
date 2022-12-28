import {CheckIcon, XCircleIcon} from "@heroicons/react/solid";
type StockIndicatorProps = {
    inStock: boolean
}
export default function StockIndicator(props: StockIndicatorProps) {
    return <>
        {props.inStock && <div className="mt-6 flex items-center">
            <CheckIcon className="flex-shrink-0 w-5 h-5 text-green-500" aria-hidden="true" />
            <p className="ml-2 text-sm text-gray-500">In stock</p>
        </div>}
        {!props.inStock && <div className="mt-6 flex items-center">
            <XCircleIcon className="flex-shrink-0 w-5 h-5 text-red-500" aria-hidden="true" />
            <p className="ml-2 text-sm text-gray-500">Out of stock</p>
        </div>}
    </>
}