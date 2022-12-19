import StoreLayout from "../../../components/layout/store-layout";
import {useGetProductsQuery} from "../../../store/apiSlice";
import Image from "next/image";
import {MoneyAmount, Product, ProductVariant} from "@medusajs/medusa";
import {toShowtime} from "../../../utils/date";
import {formatMoneyAmount} from "../../../utils/price";

export default function ProductList() {
    const {
        data: products = [],
    }  = useGetProductsQuery()

    const firstVariant = (product: Product): ProductVariant | undefined => {
        return product.variants && product.variants.length !== 0 ? product.variants[0] : undefined
    }

    return <StoreLayout>

        <div className="bg-white">
            <div className="mx-auto max-w-2xl py-16 px-4 sm:py-24 sm:px-6 lg:max-w-7xl lg:px-8">
                <div className="mt-6 grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
                    {products && products.map((product) => (
                        <div key={product.id} className="group relative">
                            <div className="min-h-80 aspect-w-1 aspect-h-1 w-full overflow-hidden rounded-md bg-gray-200 group-hover:opacity-75 lg:aspect-none lg:h-80">
                                {product.thumbnail && <Image
                                    alt={"Product Image"}
                                    fill={true}
                                    src={product.thumbnail as string}
                                    className="h-full w-full object-cover object-center lg:h-full lg:w-full"
                                />}
                            </div>
                            <div className="mt-4 flex justify-between">
                                <div>
                                    <h3 className="text-sm text-gray-700">
                                        <a href={`/store/events/view/${product.id}`}>
                                            <span aria-hidden="true" className="absolute inset-0" />
                                            {product.title}
                                        </a>
                                    </h3>
                                    {product.variants.map(v => (
                                        <p className="mt-1 text-sm text-gray-500">{v.options.map(o => `${toShowtime(o.value)}`)}</p>
                                    ))}

                                </div>
                                <p className="text-sm font-medium text-gray-900">{formatMoneyAmount(firstVariant(product)?.prices[0] as MoneyAmount)}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </StoreLayout>
}
