import {useCreateProductSaleNotificationMutation} from "../store/apiSlice";
import {toast} from "react-toastify";
import {toastOptions} from "../utils/toast-options";
import {FormModes} from "../models/models";
import ProductNotificationFormFields, {ProductNotificationValues} from "./product-notification-form-fields";

type AddProductNotificationProps = {
    onClose: () => void
    onComplete: () => void
    productId: string
}

export default function AddProductNotification(props: AddProductNotificationProps) {
    const [createProductSaleNotification] = useCreateProductSaleNotificationMutation()

    const createHandler = async (values: ProductNotificationValues) => {
        try {
            await createProductSaleNotification(values).unwrap()
            toast.success("Event notification created", toastOptions)
            props.onComplete()
        } catch (e: any) {
            toast.warning(e.data.error[0], toastOptions)
        }
    }

    return <dialog className="modal modal-open">
        <div className="modal-box">
            <h3 className="font-bold text-lg">Add Email to Notify</h3>
            <ProductNotificationFormFields onSubmit={createHandler} onClose={props.onClose} initialValues={ {productId: props.productId, email: ''} } submitButtonText={"Create"} mode={FormModes.CREATE}/>
        </div>
    </dialog>

}