import { useErrorHandler } from "@hooks/error-handler";
import { useUpdateProductAttributeMutation } from "@store/apiSlice";
import { Product } from "@models/models";

export type UpdateProductAttributeHookProps = {
  product_id: string;
  onSave?: () => void;
};
export type UpdateProductAttributeComponentProps = {
  product: Product;
  onSave?: () => void;
};
export default function useUpdateProductAttribute({
  product_id,
  onSave,
}: UpdateProductAttributeHookProps) {
  const [update] = useUpdateProductAttributeMutation();

  const updateProductAttribute = useErrorHandler(
    async (values: { name: string; value: string }) => {
      await update({
        product_id,
        ...values,
      }).unwrap();
      if (onSave) {
        onSave();
      }
    },
    { successMessage: "Saved successfully" },
  );

  return { updateProductAttribute };
}
