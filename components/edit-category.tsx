import {toast, ToastContainer} from "react-toastify";
import {toastOptions} from "../utils/toast-options";
import {useGetProductCategoryQuery, useUpdateProductCategoryMutation} from "../store/apiSlice";
import {FormModes} from "../models/models";
import * as React from "react";
import CategoryFormFields from "./category-form-fields";

type EditCategoryProps = {
    categoryId: string
    onClose: () => void
    onComplete: () => void
}
export default function EditCategory(props: EditCategoryProps) {
    const [updateProductCategory] = useUpdateProductCategoryMutation()
    const {data: category} = useGetProductCategoryQuery(props.categoryId)

    const updateCategoryHandler = async (values: any) => {
        try {
            await updateProductCategory({...values, productCategoryId: props.categoryId}).unwrap()
            toast.success("Collection updated", toastOptions)
            props.onComplete()
        } catch (e: any) {
            toast.warning(e.data.message, toastOptions)
        }
    }

    if (!category) return <div>Loading...</div>
    return   <div className={`modal modal-open`}>
        <ToastContainer/>
        <div className="modal-box">
            <h3 className="text-base font-semibold leading-6 text-gray-900"
                id="modal-title">Edit Collection</h3>
            <CategoryFormFields mode={FormModes.UPDATE} onClose={props.onClose} onSubmit={updateCategoryHandler} initialValues={ {
                name: category.name,
                accountId: '',
                handle: category.handle
            } } submitButtonText={"Update Collection"}/>
        </div>
    </div>
}