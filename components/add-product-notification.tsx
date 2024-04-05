import { useCreateProductSaleNotificationMutation } from "../store/apiSlice";
import { FormModes } from "../models/models";
import ProductNotificationFormFields, {
  ProductNotificationValues,
} from "./product-notification-form-fields";
import { useToastErrorHandler } from "../hooks/toast-error-handler";

type AddProductNotificationProps = {
  onClose: () => void;
  onComplete: () => void;
  productId: string;
};

export default function AddProductNotification(
  props: AddProductNotificationProps,
) {
  const [createProductSaleNotification] =
    useCreateProductSaleNotificationMutation();

  const createHandler = useToastErrorHandler(
    async (values: ProductNotificationValues) => {
      await createProductSaleNotification(values).unwrap();
      props.onComplete();
    },
    "Event notification created",
  );

  return (
    <dialog className="modal modal-open">
      <div className="modal-box">
        <h3 className="font-bold text-lg">Add Email to Notify</h3>
        <ProductNotificationFormFields
          onSubmit={createHandler}
          onClose={props.onClose}
          initialValues={{ productId: props.productId, email: "" }}
          submitButtonText={"Create"}
          mode={FormModes.CREATE}
        />
      </div>
    </dialog>
  );
}
