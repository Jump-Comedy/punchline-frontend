import { useCreateContentBlockForProductMutation } from "../store/apiSlice";
import ContentBlockFormFields, {
  ContentBlockValues,
} from "./content-block-form-fields";
import { FormModes } from "../models/models";
import { HasThumbnail, uploadImage } from "../utils/validate-image";
import { useMedusa } from "../hooks/medusa";
import { useToastErrorHandler } from "../hooks/toast-error-handler";

type AddContentBlockProps = {
  onClose: () => void;
  onComplete: () => void;
  productId: string;
};

export default function AddContentBlock(props: AddContentBlockProps) {
  const { medusa } = useMedusa();
  const [createContentBlockForProduct] =
    useCreateContentBlockForProductMutation();

  const createHandler = useToastErrorHandler(
    async (values: ContentBlockValues) => {
      await uploadImage(medusa, values as HasThumbnail);
      await createContentBlockForProduct(values).unwrap();
      props.onComplete();
    },
    "Content block created",
  );

  return (
    <dialog className="modal modal-open">
      <div className="modal-box">
        <h3 className="font-bold text-lg">Add Card</h3>
        <ContentBlockFormFields
          onSubmit={createHandler}
          onClose={props.onClose}
          initialValues={{
            productId: props.productId,
            thumbnail: "",
            text: "",
            title: "",
          }}
          submitButtonText={"Create"}
          mode={FormModes.CREATE}
        />
      </div>
    </dialog>
  );
}
