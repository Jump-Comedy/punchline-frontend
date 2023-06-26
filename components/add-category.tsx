import {toast, ToastContainer} from "react-toastify";
import {toastOptions} from "../utils/toast-options";
import {useAddProductCategoryToAccountMutation} from "../store/apiSlice";
import {FormModes} from "../models/models";
import * as React from "react";
import CategoryFormFields from "./category-form-fields";

type AddCategoryProps = {
    onClose: () => void
    onComplete: () => void
}
export default function AddCategory(props: AddCategoryProps) {
    const [addProductCategoryToAccount] = useAddProductCategoryToAccountMutation()

    const createCategoryHandler = async (values: any) => {
        try {
            await addProductCategoryToAccount(values).unwrap()
            toast.success("Collection added", toastOptions)
            props.onComplete()
        } catch (e: any) {
            toast.warning(e.data.error[0], toastOptions)
        }
    }

    return   <div className={`modal modal-open`}>
        <ToastContainer/>
        <div className="modal-box">
            <h3 className="text-base font-semibold leading-6 text-gray-900"
                id="modal-title">Add Collection</h3>
            <CategoryFormFields mode={FormModes.CREATE} onClose={props.onClose} onSubmit={createCategoryHandler} initialValues={ {
                name: '',
                accountId: '',
                handle: 'example'
            } } submitButtonText={"Create Collection"}/>
        </div>
    </div>
}