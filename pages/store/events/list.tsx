import StoreLayout from "../../../components/layout/store-layout";
import {useGetProductsQuery} from "../../../store/apiSlice";
import {MoneyAmount, Product, ProductVariant} from "@medusajs/medusa";
import {toShowtime} from "../../../utils/date";
import {formatMoneyAmount} from "../../../utils/price";
import StockIndicator from "../../../components/stock-indicator";
import {isProductInStock} from "../../../utils/cart";

export default function ProductList() {
    const {
        data: products = [],
    }  = useGetProductsQuery()

    const firstVariant = (product: Product): ProductVariant | undefined => {
        return product.variants && product.variants.length !== 0 ? product.variants[0] : undefined
    }

    return <StoreLayout>

        <div className="bg-white">
            <div className="max-w-2xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:max-w-7xl lg:px-8">
                <div className="grid grid-cols-1 gap-y-4 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3 lg:gap-x-8">
                    {products && products.map((product) => (
                        <div
                            key={product.id}
                            className="group relative bg-white border border-gray-200 rounded-lg flex flex-col overflow-hidden"
                        >
                            <div className="aspect-w-3 aspect-h-4 bg-gray-200 group-hover:opacity-75 sm:aspect-none sm:h-96">
                                {product.thumbnail && <img
                                    src={product.thumbnail}
                                    alt={product.title}
                                    className="w-full h-full object-center object-cover sm:w-full sm:h-full"
                                />}
                            </div>
                            <div className="flex-1 p-4 space-y-2 flex flex-col">
                                <h3 className="text-sm font-medium text-gray-900">
                                    <a href={`/store/events/view/${product.id}`}>
                                        <span aria-hidden="true" className="absolute inset-0" />
                                        {product.title}
                                    </a>
                                </h3>
                                <p className="text-sm text-gray-500">{product.description}</p>
                                <div className="flex-1 flex flex-col justify-end">
                                    {product.variants.map(v => (
                                        <p key={v.id} className="text-sm italic text-gray-500">{v.options.map(o => `${toShowtime(o.value)}`)}</p>
                                    ))}
                                    <p className="text-base font-medium text-gray-900">{formatMoneyAmount(firstVariant(product)?.prices[0] as MoneyAmount)}</p>
                                </div>
                                <StockIndicator inStock={isProductInStock(product)}/>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </StoreLayout>
}
