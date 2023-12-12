"use client"
import {useGetPaymentAccountsQuery} from "../../../../store/apiSlice";
import {useEffect, useState} from "react";
import {ProductCategory} from "../../../../models/models";
import TableWrapper from "../../../../components/tables/table-wrapper";
import TableColumn from "../../../../components/tables/table-column";
import EmptyListState from "../../../../components/empty-list-state";
import {makeSlugUrl} from "../../../../utils/slug";
import AddCategory from "../../../../components/add-category";
import {FaLink} from "react-icons/fa";
import Link from "next/link";
import EditCategory from "../../../../components/edit-category";
import TableLink from "../../../../components/tables/table-link";
import {formatDate} from "../../../../utils/date";
import {PageNameNew} from "../../../../components/page-name-new";

export default function Page() {
    const {data: user, refetch: paymentAccountsRefetch} = useGetPaymentAccountsQuery()
    const [categories, setCategories] = useState<ProductCategory[]>()
    const [showCreateCategoryModal, setShowCreateCategoryModal] = useState(false)
    const [categoryId, setCategoryId] = useState("")

    useEffect(() => {
        if (!user) return
        const cats = user.accounts.map(a => a.productCategories).flat()
        cats.sort((a, b) => a.created_at.toString().localeCompare(b.created_at.toString()))
        setCategories(cats)

    }, [user])
    if (!categories) return <div>Loading...</div>
    return <>
        <PageNameNew title={"Categories"}>
            <button className={"btn btn-primary"} onClick={() => setShowCreateCategoryModal(true)}>Add Category</button>
        </PageNameNew>
        <p>
            Categories are sets of shows which have a dedicated page with a customizable URL.
            You can add events to categories from the event detail page.
        </p>
        {categories.length !== 0 ? <TableWrapper>
            <thead className="bg-gray-50">
                <TableColumn heading={true}>Name</TableColumn>
                <TableColumn heading={true}>URL</TableColumn>
                <TableColumn heading={true}>Created</TableColumn>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
            {categories.map(c => <tr key={c.id}>
                <TableColumn><TableLink href={"#"} onClick={(e: any) => {e.preventDefault(); setCategoryId(c.id)}}>{c.name}</TableLink></TableColumn>
                <TableColumn>
                    <div className={"flex gap-x-4 items-center"}><div>{makeSlugUrl(c.handle)}</div> <Link target={"_blank"} href={makeSlugUrl(c.handle)}><FaLink/></Link></div>
                </TableColumn>
                <TableColumn>
                    {formatDate(c.created_at)}
                </TableColumn>
                </tr>)}
            </tbody>
        </TableWrapper> : <EmptyListState list={categories} message={"No categories found"}/>}

        {showCreateCategoryModal && <AddCategory onClose={() => setShowCreateCategoryModal(false)} onComplete={() => { setShowCreateCategoryModal(false); paymentAccountsRefetch()}}/>}
        {categoryId && <EditCategory categoryId={categoryId} onClose={() => setCategoryId("")} onComplete={() => { setCategoryId(""); paymentAccountsRefetch()}}/>}
    </>
}