import {
    useDeleteProductMutation,
    useLazyGetProductsToManageQuery
} from "../../../store/apiSlice";
import Link from "next/link";
import {useRouter} from "next/router";
import {toShowtime} from "../../../utils/date";
import {useAppDispatch} from "../../../store/store";
import {addSuccess} from "../../../store/messages-slice";
import {ReactElement, useEffect, useState} from "react";
import {Product} from "@medusajs/medusa";
import {NextPageWithLayout} from "../../_app";
import AdminLayout2 from "../../../components/layout/admin-layout2";

const Page: NextPageWithLayout = () => {

    const [getProducts] = useLazyGetProductsToManageQuery()
    const [products, setProducts] = useState<Product[]>()

    useEffect(() => {
        const load = async () => {
            const products = await getProducts()
            setProducts(products.data)
        }
        load()
    }, [getProducts])

    const [deleteProduct] = useDeleteProductMutation();
    const router = useRouter()
    const dispatch = useAppDispatch()

    const deleteProductHandler = async (e: any, id: string) => {
        e.preventDefault()
        await deleteProduct(id)
        dispatch(addSuccess("Product deleted"))
    }

    return <div className="overflow-x-auto w-full">
            <table className="table w-full">
                <thead>
                <tr>
                    <th>Name</th>
                    <th>Manage Tickets</th>
                    <th></th>
                    <th></th>
                </tr>
                </thead>
                <tbody>
                {products && products.map( (p) => (
                <tr key={p.id}>
                    <td>
                        <div className="flex items-center space-x-3">
                            <div className="avatar">
                                <div className="mask mask-squircle w-12 h-12">
                                    {p.thumbnail && <img src={p.thumbnail} alt="Avatar Tailwind CSS Component" />}
                                </div>
                            </div>
                            <div>
                                <div className="font-bold">{p.title}</div>
                            </div>
                        </div>
                    </td>
                    <td>
                        <div className="dropdown">
                            {p.variants.length === 1 && <button className="btn" onClick={e => router.push(`/admin/events/manage-tickets/${p.variants[0].id}`)}>Manage Tickets</button>}
                            {p.variants.length >1 && <>
                                <label tabIndex={0} className="btn m-1">Manage Tickets</label>
                            <ul tabIndex={0} className="dropdown-content menu p-2 shadow bg-base-100 rounded-box w-52">
                                {p.variants.map(v => <li key={v.id}><Link href={`/admin/events/manage-tickets/${v.id}`}>{toShowtime(v.title)}</Link></li>)}

                            </ul></>}
                        </div>
                    </td>
                    <td>
                        <Link href={`/admin/events/edit/${p.id}`}>Edit</Link>
                    </td>
                    <td>
                        <Link href={"#"} onClick={e => deleteProductHandler(e, p.id)}>Delete</Link>
                    </td>
                </tr>
                ))}
                </tbody>
            </table>
        </div>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout2 pageName={"Manage Users"}>
           {page}
        </AdminLayout2>
    )
}