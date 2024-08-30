import { useErrorHandler } from "@hooks/error-handler";
import { useUpdateVariantAttributeMutation } from "@store/apiSlice";

export type UpdateVariantAttributeHookProps = {
  variant_id: string;
  onSave?: () => void;
};

export default function useUpdateVariantAttribute({
  variant_id,
  onSave,
}: UpdateVariantAttributeHookProps) {
  const [updateVariantAttribute] = useUpdateVariantAttributeMutation();

  const saveVariantAttribute = useErrorHandler(
    async (values: { name: string; value: string }) => {
      await updateVariantAttribute({
        variant_id,
        ...values,
      }).unwrap();
      if (onSave) {
        onSave();
      }
    },
    { successMessage: "Saved successfully" },
  );

  return { saveVariantAttribute };
}
