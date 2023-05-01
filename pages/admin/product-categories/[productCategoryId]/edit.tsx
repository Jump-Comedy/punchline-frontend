import * as React from "react";
import {ReactElement, useEffect, useState} from "react";
import Head from "next/head";
import {NextPageWithLayout} from "../../../_app";
import AdminLayout from "../../../../components/layout/admin-layout";
import {useLazyGetProductCategoryQuery, useUpdateProductCategoryMutation} from "../../../../store/apiSlice";
import {ProductCategory} from "../../../../models/models";
import {useSearchParams} from "next/navigation";
import {addError, addSuccess} from "../../../../store/messages-slice";
import {scrollToTop} from "../../../../utils/scroll-to-top";
import {useAppDispatch} from "../../../../store/store";
import {ProductCategoryFormFields, ProductCategoryValues} from "../../../../components/product-category-form-fields";
import {isProductCategory} from "../../../../guards/isProductCategory";

const Page: NextPageWithLayout = () => {
    const searchParams = useSearchParams()
    const productCategoryId = searchParams.get("productCategoryId")
    const [getProductCategory] = useLazyGetProductCategoryQuery()
    const [productCategory, setProductCategory] = useState<ProductCategory>()
    const [initialValues, setInitialValues] = useState<ProductCategoryValues>()
    const [updateProductCategory] = useUpdateProductCategoryMutation()
    const dispatch = useAppDispatch()

    useEffect(() => {
        if (!productCategoryId) return
        const load = async () => {
            const result = (await getProductCategory(productCategoryId as string)).data
            if (isProductCategory(result)) {
                setProductCategory(result)
                setInitialValues({
                    name: result.name
                })
            }
        }
        load()
    }, [productCategoryId])

    const saveProductCategory = async (values: ProductCategoryValues) => {
        try {
            await updateProductCategory({productCategoryId, ...values}).unwrap()
            dispatch(addSuccess("Account updated"))
            scrollToTop()
        } catch (e: any) {
            dispatch(addError(e.data.error))
        }
    }
    if (!productCategory || !initialValues) return <>Loading...</>
    return <>
        <Head>
            <title>Edit Account</title>
        </Head>
        <ProductCategoryFormFields onSubmit={saveProductCategory} initialValues={initialValues} submitButtonText={"Save Product Category"}/>

    </>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Edit Product Category"}>
            {page}
        </AdminLayout>
    )
}