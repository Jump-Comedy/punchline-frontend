import * as React from "react";
import {ReactElement, useState} from "react";
import Head from "next/head";
import {NextPageWithLayout} from "../../_app";
import AdminLayout from "../../../components/layout/admin-layout";
import {useAddProductCategoryMutation} from "../../../store/apiSlice";
import {addError, addSuccess} from "../../../store/messages-slice";
import {scrollToTop} from "../../../utils/scroll-to-top";
import {useAppDispatch} from "../../../store/store";
import {useRouter} from "next/router";
import {ProductCategoryFormFields, ProductCategoryValues} from "../../../components/product-category-form-fields";

const Page: NextPageWithLayout = () => {
    const [initialValues, setInitialValues] = useState<ProductCategoryValues>({
        name: '',
    })
    const router = useRouter()
    const dispatch = useAppDispatch()
    const [addProductCategory] = useAddProductCategoryMutation()

    const createProductCategory = async (values: ProductCategoryValues) => {
        try {
            const category = await addProductCategory(values).unwrap()
            router.push(`/admin/product-categories/${category.id}/edit`).then(() => {
                dispatch(addSuccess("Product Category created"))
            })
            scrollToTop()
        } catch (e: any) {
            dispatch(addError(e.data.error))
        }
    }
    if (!initialValues) return <>Loading...</>
    return <>
        <Head>
            <title>Edit Account</title>
        </Head>
        <ProductCategoryFormFields onSubmit={createProductCategory} initialValues={initialValues} submitButtonText={"Add Product Category"}/>
    </>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Create Product Category"}>
            {page}
        </AdminLayout>
    )
}